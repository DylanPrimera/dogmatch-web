import type { Metadata } from "next";
import { connection } from "next/server";
import { LegalDocument } from "@/components/legal/legal-document";
import { supportEmail } from "@/config/support";
import { SiteFooter } from "../ui/site-footer";
import { SiteHeader } from "../ui/site-header";
import { termsSections } from "./terms-sections";

export const metadata: Metadata = { title: "Términos de uso" };

export default async function TermsPage() {
  await connection();
  return (
    <>
      <SiteHeader />
      <main id="content">
        <LegalDocument
          title="Términos de uso"
          intro={<p>Estos términos explican cómo funciona DogMatch y las reglas para usarla. Al crear tu cuenta los aceptas.</p>}
          sections={termsSections(supportEmail())}
        />
      </main>
      <SiteFooter />
    </>
  );
}
