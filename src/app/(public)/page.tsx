import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Benefits } from "./ui/benefits";
import { ClosingCta } from "./ui/closing-cta";
import { Faq } from "./ui/faq";
import { Hero } from "./ui/hero";
import { HowItWorks } from "./ui/how-it-works";
import { PhotoCredits } from "./ui/photo-credits";
import { Rules } from "./ui/rules";
import { ScrollToTopButton } from "./ui/scroll-to-top-button";
import { SiteFooter } from "./ui/site-footer";
import { SiteHeader } from "./ui/site-header";
import { VerificationBand } from "./ui/verification-band";

export const metadata: Metadata = {
  title: { absolute: "DogMatch · Pareja para tu perro, de su misma raza" },
  description: "Encuentra pareja de cruce para tu perro dentro de su misma raza, con perros verificados y chat seguro antes de compartir tu WhatsApp.",
};

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) redirect("/discover");
  return (
    <div data-landing>
      <SiteHeader showSections stickyOnMobile />
      <main id="content">
        <Hero />
        <Benefits />
        <HowItWorks />
        <Rules />
        <VerificationBand />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
      <PhotoCredits />
      <ScrollToTopButton />
    </div>
  );
}
