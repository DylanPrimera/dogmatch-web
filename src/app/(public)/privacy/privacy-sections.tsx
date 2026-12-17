import Link from "next/link";
import type { LegalSection } from "@/components/legal/legal-document";
import { LegalPlaceholder } from "@/components/legal/legal-placeholder";
import { legalPlaceholders } from "@/config/legal";

const providers = [
  { name: "Clerk", purpose: "cuentas, inicio de sesión y correo de acceso" },
  { name: "Cloudinary", purpose: "fotos de los perros y documentos de verificación" },
  { name: "Vercel", purpose: "alojamiento de la aplicación web" },
  { name: "Railway", purpose: "servidor y base de datos" },
  { name: "Resend", purpose: "envío de correos de la app" },
];

export const privacySections: LegalSection[] = [
  {
    id: "responsable",
    title: "Responsable del tratamiento",
    content: (
      <p>
        El responsable del tratamiento de tus datos es <LegalPlaceholder>{legalPlaceholders.dataControllerName}</LegalPlaceholder>, identificado con{" "}
        <LegalPlaceholder>{legalPlaceholders.dataControllerId}</LegalPlaceholder>, con domicilio en{" "}
        <LegalPlaceholder>{legalPlaceholders.dataControllerAddress}</LegalPlaceholder>. Correo de contacto:{" "}
        <LegalPlaceholder>{legalPlaceholders.rightsContactEmail}</LegalPlaceholder>.
      </p>
    ),
  },
  {
    id: "datos",
    title: "Qué datos tratamos",
    content: (
      <ul className="grid list-disc gap-1.5 pl-5">
        <li>Tu correo y los datos de acceso que gestiona Clerk.</li>
        <li>Tu municipio y, si decides activarla, una ubicación aproximada redondeada a cerca de 1 km. Nunca mostramos tu ubicación exacta a otros dueños.</li>
        <li>Los datos y las fotos de tus perros.</li>
        <li>Los documentos de verificación que subas (carné de vacunas o pedigrí).</li>
        <li>Los mensajes del chat y, si los dos dueños aceptan compartirlo, tu número de WhatsApp.</li>
        <li>Tus likes, matches, bloqueos y reportes, y las fechas en que aceptaste estos documentos.</li>
      </ul>
    ),
  },
  {
    id: "finalidades",
    title: "Para qué los usamos",
    content: (
      <ul className="grid list-disc gap-1.5 pl-5">
        <li>Crear tu cuenta y los perfiles de tus perros.</li>
        <li>Mostrarte perros compatibles de la misma raza y calcular rangos de distancia aproximados.</li>
        <li>Permitir el chat entre dueños con match y compartir el WhatsApp solo si los dos aceptan.</li>
        <li>Revisar los documentos de verificación y mostrar la insignia correspondiente.</li>
        <li>Atender reportes, aplicar las reglas de la comunidad y prevenir abusos.</li>
        <li>Enviarte correos sobre matches y mensajes, que puedes apagar desde tu perfil.</li>
      </ul>
    ),
  },
  {
    id: "sensibles",
    title: "Datos sensibles y menores de edad",
    content: (
      <>
        <p>No te pedimos datos sensibles. Si un documento de verificación trae datos tuyos que no hacen falta, puedes taparlos antes de subirlo. La verificación es opcional.</p>
        <p>DogMatch es solo para mayores de 18 años. No tratamos a sabiendas datos de menores de edad.</p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Tus derechos",
    content: (
      <>
        <p>Según la Ley 1581 de 2012, como titular puedes:</p>
        <ul className="grid list-disc gap-1.5 pl-5">
          <li>Conocer, actualizar y rectificar tus datos.</li>
          <li>Pedir prueba de la autorización que nos diste.</li>
          <li>Saber qué uso le hemos dado a tus datos.</li>
          <li>Revocar la autorización y pedir que borremos tus datos cuando no exista un deber legal de conservarlos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
          <li>Acceder gratis a tus datos.</li>
        </ul>
      </>
    ),
  },
  {
    id: "canal",
    title: "Cómo ejercer tus derechos",
    content: (
      <>
        <p>
          Escribe a <LegalPlaceholder>{legalPlaceholders.rightsContactEmail}</LegalPlaceholder> desde el correo de tu cuenta, con tu solicitud y los datos
          que quieres conocer, corregir o borrar.
        </p>
        <p>
          Respondemos las consultas en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles, como indica la ley. También puedes
          borrar tu cuenta en cualquier momento desde tu perfil.
        </p>
      </>
    ),
  },
  {
    id: "transferencia",
    title: "Transferencia y transmisión internacional",
    content: (
      <>
        <p>
          Para funcionar, DogMatch usa proveedores que pueden tratar tus datos fuera de Colombia. Al registrarte nos das tu autorización expresa para
          esa transferencia. Los proveedores son:
        </p>
        <ul className="grid list-disc gap-1.5 pl-5">
          {providers.map((provider) => (
            <li key={provider.name}>
              <strong className="font-semibold text-ink">{provider.name}:</strong> {provider.purpose}.
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "conservacion",
    title: "Cuánto tiempo guardamos tus datos",
    content: (
      <>
        <p>
          Cuando borras tu cuenta, borramos tu perfil, tus perros, sus fotos y documentos, tus likes y tus mensajes. Al deshacer un match o bloquear a
          alguien borramos los mensajes de esa conversación.
        </p>
        <p>Si hay un reporte abierto que involucra esos datos, los conservamos solo hasta resolverlo.</p>
      </>
    ),
  },
  {
    id: "seguridad",
    title: "Seguridad",
    content: (
      <p>
        Los documentos de verificación son privados y solo los ve un administrador con enlaces que vencen. Quitamos los metadatos de las fotos y los
        registros técnicos no guardan correos, mensajes ni coordenadas.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "Cambios a esta política",
    content: (
      <p>
        Si cambiamos esta política, te pediremos que la aceptes de nuevo antes de seguir usando DogMatch. Lee también los{" "}
        <Link href="/terms" className="text-ink underline">
          Términos de uso
        </Link>
        .
      </p>
    ),
  },
];
