import { landingPhotoCredits } from "@/config/photo-credits";

export function PhotoCredits() {
  return (
    <p className="mx-auto max-w-6xl px-5 pb-10 text-xs leading-relaxed text-ink-2 md:px-10">
      Fotos de ejemplo:{" "}
      {landingPhotoCredits.map((credit, index) => (
        <span key={credit.sourceUrl}>
          <a href={credit.sourceUrl} className="text-ink-2 underline hover:text-ink">
            «{credit.title}»
          </a>{" "}
          de {credit.author},{" "}
          <a href={credit.licenseUrl} className="text-ink-2 underline hover:text-ink">
            {credit.license}
          </a>
          {index < landingPhotoCredits.length - 1 ? "; " : ". "}
        </span>
      ))}
      Recortadas y con ajuste de color.
    </p>
  );
}
