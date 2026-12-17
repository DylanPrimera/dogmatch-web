import type { Metadata } from "next";
import { connection } from "next/server";
import { LegalDocument } from "@/components/legal/legal-document";
import { SiteFooter } from "../ui/site-footer";
import { SiteHeader } from "../ui/site-header";
import { privacySections } from "./privacy-sections";

export const metadata: Metadata = { title: "Política de tratamiento de datos" };

export default async function PrivacyPage() {
  await connection();
  return (
    <>
      <SiteHeader />
      <main id="content">
        <LegalDocument
          title="Política de tratamiento de datos"
          intro={<p>Esta política explica qué datos personales trata DogMatch, para qué y cómo puedes ejercer tus derechos según la Ley 1581 de 2012.</p>}
          sections={privacySections}
        />
      </main>
      <SiteFooter />
    </>
  );
}
