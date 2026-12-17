import { errorMessage, genericErrorMessage } from "./error-messages";

describe("errorMessage", () => {
  it("uses the approved mockup text for the like limit", () => {
    expect(errorMessage("LIKE_LIMIT_REACHED")).toBe("Llegaste al límite de 50 likes de hoy entre todos tus perros.");
  });

  it("uses the approved mockup text for WhatsApp", () => {
    expect(errorMessage("WHATSAPP_INVALID")).toBe("Revisa el número: debe tener 10 dígitos, por ejemplo 300 123 4567.");
  });

  it("uses the approved mockup text for the distance filter without location", () => {
    expect(errorMessage("LOCATION_REQUIRED")).toBe("Para filtrar por distancia, activa tu ubicación en tu perfil.");
  });

  it("explains the discovery and search rate limit", () => {
    expect(errorMessage("RATE_LIMITED")).toBe("Vas muy rápido. Espera un minuto e intenta de nuevo.");
  });

  it("falls back to a generic message", () => {
    expect(errorMessage("SOMETHING_NEW")).toBe(genericErrorMessage);
  });
});
