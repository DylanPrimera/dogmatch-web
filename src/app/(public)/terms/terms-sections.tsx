import Link from "next/link";
import type { LegalSection } from "@/components/legal/legal-document";
import { LegalPlaceholder } from "@/components/legal/legal-placeholder";
import { legalPlaceholders } from "@/config/legal";

export function termsSections(supportEmail: string): LegalSection[] {
  return [
    {
      id: "servicio",
      title: "Qué es DogMatch",
      content: (
        <>
          <p>
            DogMatch es una aplicación gratuita que conecta a dueños de perros de la misma raza en Colombia para conversar sobre un posible cruce. El
            servicio lo presta <LegalPlaceholder>{legalPlaceholders.dataControllerName}</LegalPlaceholder>.
          </p>
          <p>
            DogMatch solo conecta dueños. No reemplaza el criterio de tu veterinario: antes de un cruce, consulta con él la salud de los dos perros.
          </p>
        </>
      ),
    },
    {
      id: "requisitos",
      title: "Quién puede usarla",
      content: <p>Debes ser mayor de 18 años y dueño de los perros que registras. Al registrarte confirmas que cumples estos requisitos.</p>,
    },
    {
      id: "cuenta",
      title: "Tu cuenta",
      content: (
        <p>
          Eres responsable de lo que se haga con tu cuenta y de que tus datos y los de tus perros sean reales. Puedes borrar tu cuenta cuando quieras
          desde tu perfil.
        </p>
      ),
    },
    {
      id: "perros",
      title: "Perfiles de perros",
      content: (
        <ul className="grid list-disc gap-1.5 pl-5">
          <li>Solo se muestran perros de la misma raza, del sexo opuesto y de 12 meses o más.</li>
          <li>Las razas que la Ley 1801 de 2016 no permite y sus cruces no se pueden registrar.</li>
          <li>Las fotos deben ser de tu perro. No publiques fotos de otras personas sin su permiso.</li>
          <li>La verificación es opcional. Un administrador revisa el documento y la insignia dice qué se revisó; no es una garantía sobre la salud ni el origen del perro.</li>
        </ul>
      ),
    },
    {
      id: "conducta",
      title: "Reglas de la comunidad",
      content: (
        <>
          <p>En DogMatch no se permite:</p>
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>Vender cachorros, cobrar por un cruce o publicar anuncios. DogMatch es para dueños particulares, no para criaderos.</li>
            <li>Acosar, amenazar u ofender a otros dueños.</li>
            <li>Suplantar a otra persona o publicar datos falsos.</li>
            <li>Copiar perfiles de forma automática o usar la app para fines distintos a los que describen estos términos.</li>
          </ul>
          <p>Puedes bloquear o reportar a otro dueño desde el chat. Un administrador revisa cada reporte.</p>
        </>
      ),
    },
    {
      id: "chat",
      title: "Chat y WhatsApp",
      content: (
        <p>
          El chat solo se abre con match. Tu número de WhatsApp solo se comparte si los dos dueños aceptan, y puedes retirarlo cuando quieras. Lo que
          acuerden fuera de DogMatch es responsabilidad de cada dueño.
        </p>
      ),
    },
    {
      id: "cierre",
      title: "Cierre de cuentas",
      content: (
        <p>
          Si incumples estas reglas, un administrador puede cerrar tu cuenta. Al cerrarla se borran tus mensajes y documentos. Puedes apelar
          escribiendo a {supportEmail ? <a href={`mailto:${supportEmail}`} className="text-ink underline">{supportEmail}</a> : "nuestro correo de soporte"}.
        </p>
      ),
    },
    {
      id: "responsabilidad",
      title: "Responsabilidad",
      content: (
        <p>
          DogMatch no participa en los acuerdos entre dueños ni responde por la salud, el comportamiento o el origen de los perros, ni por lo que pase
          en encuentros fuera de la app. Usa tu criterio y cuida tu seguridad al reunirte con otra persona.
        </p>
      ),
    },
    {
      id: "datos",
      title: "Datos personales",
      content: (
        <p>
          Tratamos tus datos según la{" "}
          <Link href="/privacy" className="text-ink underline">
            Política de tratamiento de datos
          </Link>
          .
        </p>
      ),
    },
    {
      id: "cambios",
      title: "Cambios a estos términos",
      content: <p>Si cambiamos estos términos, te pediremos que los aceptes de nuevo antes de seguir usando DogMatch.</p>,
    },
    {
      id: "contacto",
      title: "Contacto",
      content: (
        <p>
          Para preguntas sobre estos términos escribe a <LegalPlaceholder>{legalPlaceholders.rightsContactEmail}</LegalPlaceholder>.
        </p>
      ),
    },
  ];
}
