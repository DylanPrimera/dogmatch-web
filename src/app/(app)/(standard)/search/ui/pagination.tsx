import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import Link from "next/link";
import { createPageUrl } from "@/utils/create-page-url";

interface PaginationProps {
  page: number;
  pages: number;
  query: string;
}

const windowSize = 5;

export function visiblePages(page: number, pages: number): number[] {
  const count = Math.min(windowSize, pages);
  const first = Math.min(Math.max(1, page - Math.floor(count / 2)), pages - count + 1);
  return Array.from({ length: count }, (_, index) => first + index);
}

const stepClass = "btn btn-secondary btn-sm px-3";

export function Pagination({ page, pages, query }: PaginationProps) {
  const hrefFor = (target: number) => createPageUrl("/search", new URLSearchParams(query), { page: target > 1 ? target : null });
  return (
    <nav aria-label="Páginas de resultados" className="mt-8 flex items-center justify-between gap-2 lg:justify-center lg:gap-3">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={stepClass}>
          <IconChevronLeft className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">Anterior</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={stepClass}>
          <IconChevronLeft className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">Anterior</span>
        </span>
      )}
      <p className="text-[15px] text-ink-2 lg:hidden">
        Página <span className="font-semibold text-ink">{page}</span> de {pages}
      </p>
      <ol className="hidden items-center gap-2 lg:flex">
        {visiblePages(page, pages).map((number) => (
          <li key={number}>
            <Link
              href={hrefFor(number)}
              aria-current={number === page ? "page" : undefined}
              className={
                number === page
                  ? "flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-on-accent no-underline"
                  : "flex size-10 items-center justify-center rounded-full text-sm font-semibold text-ink no-underline hover:bg-ivory"
              }
            >
              {number}
            </Link>
          </li>
        ))}
      </ol>
      {page < pages ? (
        <Link href={hrefFor(page + 1)} className={stepClass}>
          <IconChevronRight className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">Siguiente</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={stepClass}>
          <IconChevronRight className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">Siguiente</span>
        </span>
      )}
    </nav>
  );
}
