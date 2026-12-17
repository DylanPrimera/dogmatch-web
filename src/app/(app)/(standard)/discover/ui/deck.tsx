"use client";

import { IconLock, IconPaw, IconPawOff, IconSearch } from "@tabler/icons-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDiscovery } from "@/actions/discovery/get-discovery";
import { likeDog } from "@/actions/discovery/like-dog";
import { passDog } from "@/actions/discovery/pass-dog";
import { LikeCounter } from "@/components/dogs/like-counter/like-counter";
import { MatchSheet } from "@/components/matches/match-sheet/match-sheet";
import { ButtonLink } from "@/components/ui/button/button";
import { EmptySolidIcon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/notice/notice";
import type { PublicDog } from "@/interfaces/discovery";
import type { MatchSummary } from "@/interfaces/matches";
import { errorMessage } from "@/utils/error-messages";
import { DogCard } from "./dog-card";
import { dragTransform, stampFor, useSwipeGesture, type SwipeDirection } from "./swipe-gesture";

interface DeckProps {
  activeDog: { id: string; name: string; breedName: string };
  initialDogs: PublicDog[];
  initialRemaining: number;
  limit: number;
}

const retryableCodes = new Set(["API_UNAVAILABLE", "INTERNAL_ERROR"]);

function ignoresKeys(target: EventTarget | null): boolean {
  if (document.querySelector("dialog[open]")) return true;
  return target instanceof Element && target.closest("input, textarea, select, dialog") !== null;
}

export function Deck({ activeDog, initialDogs, initialRemaining, limit }: DeckProps) {
  const [queue, setQueue] = useState(initialDogs);
  const [remaining, setRemaining] = useState(initialRemaining);
  const [exhausted, setExhausted] = useState(initialDogs.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [match, setMatch] = useState<MatchSummary | null>(null);
  const pending = useRef(new Set<Promise<unknown>>());
  const refilling = useRef(false);
  const current = queue[0];
  const canLike = remaining > 0;

  const track = useCallback((promise: Promise<unknown>) => {
    pending.current.add(promise);
    void promise.finally(() => pending.current.delete(promise));
  }, []);

  const putBack = useCallback((dog: PublicDog) => {
    setQueue((items) => (items.some((item) => item.id === dog.id) ? items : [dog, ...items]));
  }, []);

  const act = useCallback(
    (direction: SwipeDirection) => {
      if (!current || (direction === "like" && !canLike)) return;
      setError(null);
      setQueue((items) => items.slice(1));
      if (direction === "like") {
        track(
          likeDog(activeDog.id, current.id, "DISCOVERY").then((result) => {
            if (result.ok) {
              setRemaining(result.data.likesRemainingToday);
              if (result.data.match) setMatch(result.data.match);
              return;
            }
            if (result.error.code === "LIKE_LIMIT_REACHED") {
              setRemaining(0);
              putBack(current);
              return;
            }
            setError(errorMessage(result.error.code));
            if (retryableCodes.has(result.error.code)) putBack(current);
          }),
        );
        return;
      }
      track(
        passDog(activeDog.id, current.id).then((result) => {
          if (result.ok) return;
          setError(errorMessage(result.error.code));
          if (retryableCodes.has(result.error.code)) putBack(current);
        }),
      );
    },
    [activeDog.id, canLike, current, putBack, track],
  );

  useEffect(() => {
    if (queue.length > 0 || exhausted || refilling.current) return;
    refilling.current = true;
    void Promise.allSettled([...pending.current])
      .then(() => getDiscovery(activeDog.id))
      .then((result) => {
        if (!result.ok) {
          setError(errorMessage(result.error.code));
          return;
        }
        if (result.data.length === 0) setExhausted(true);
        else setQueue(result.data);
      })
      .finally(() => {
        refilling.current = false;
      });
  }, [activeDog.id, exhausted, queue.length]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (ignoresKeys(event.target)) return;
      if (event.key === "ArrowLeft") act("pass");
      if (event.key === "ArrowRight") act("like");
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [act]);

  const gesture = useSwipeGesture({ canLike, onSwipe: act });

  return (
    <>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 lg:mx-auto lg:max-w-4xl">
        <LikeCounter remaining={remaining} limit={limit} />
      </div>

      {error ? (
        <Notice tone="error" className="mx-auto mt-4 max-w-[26rem] lg:max-w-4xl">
          {error}
        </Notice>
      ) : null}

      {current ? (
        <section aria-label="Perro sugerido" className="mx-auto mt-2 max-w-[26rem] lg:mt-5 lg:max-w-4xl">
          <div key={current.id} className="deck-fig deck-enter">
            <div
              className="deck-drag relative touch-pan-y select-none"
              style={{ transform: dragTransform(gesture.deltaX) }}
              {...gesture.handlers}
            >
              <DogCard key={current.id} dog={current} stamp={stampFor(gesture.deltaX)}>
                {canLike ? (
                  <div className="mt-4 grid grid-cols-2 gap-3 lg:mt-auto lg:pt-8">
                    <button type="button" className="btn btn-secondary min-h-14" onClick={() => act("pass")}>
                      <IconPawOff className="size-5 shrink-0" aria-hidden="true" />
                      Pasar
                    </button>
                    <button type="button" className="btn btn-primary min-h-14" onClick={() => act("like")}>
                      <IconPaw className="size-5 shrink-0" aria-hidden="true" />
                      Me gusta
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 grid gap-3 lg:mt-auto lg:pt-8">
                    <div className="flex items-start gap-3 rounded-xl bg-ivory px-4 py-3">
                      <IconLock className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
                      <p className="text-[15px] leading-snug text-ink">
                        <span className="font-semibold">Llegaste al límite de 50 likes de hoy entre todos tus perros.</span> Puedes seguir
                        pasando perros.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button type="button" className="btn btn-secondary min-h-14" onClick={() => act("pass")}>
                        <IconPawOff className="size-5 shrink-0" aria-hidden="true" />
                        Pasar
                      </button>
                      <button type="button" className="btn btn-secondary min-h-14" disabled aria-disabled="true">
                        <IconPaw className="size-5 shrink-0" aria-hidden="true" />
                        Me gusta
                      </button>
                    </div>
                  </div>
                )}
                <p className="mt-3 text-[13px] leading-snug text-ink-2">Pasar es definitivo: este perro no vuelve a aparecer.</p>
                <p className="mt-1 hidden text-[13px] text-ink-2 lg:block">
                  Con el teclado:{" "}
                  <kbd className="rounded-md border border-line-strong bg-paper px-1.5 font-sans font-semibold text-ink">←</kbd> pasar,{" "}
                  <kbd className="rounded-md border border-line-strong bg-paper px-1.5 font-sans font-semibold text-ink">→</kbd> me gusta.
                </p>
              </DogCard>
            </div>
          </div>
        </section>
      ) : null}

      {!current && exhausted ? (
        <section
          aria-labelledby="empty-deck-title"
          className="mx-auto mt-6 flex max-w-[26rem] flex-col items-center rounded-[28px] border border-line bg-card px-6 py-12 text-center lg:mt-10 lg:max-w-xl lg:py-16"
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
            <EmptySolidIcon className="size-12 shrink-0" />
          </span>
          <h2 id="empty-deck-title" className="mt-5 text-2xl font-bold tracking-[-0.02em]">
            Por ahora no hay más perros
          </h2>
          <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-ink-2">
            Ya viste todos los {activeDog.breedName} disponibles para {activeDog.name}. Vuelve más tarde: cada día se suman perros nuevos.
          </p>
          <ButtonLink href="/search" variant="secondary" className="mt-6">
            <IconSearch className="size-5 shrink-0" aria-hidden="true" />
            Ir a Buscar
          </ButtonLink>
        </section>
      ) : null}

      <MatchSheet match={match} onClose={() => setMatch(null)} />
    </>
  );
}
