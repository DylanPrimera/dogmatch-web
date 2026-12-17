import { formatWhatsapp, nationalNumber, whatsappLink } from "./whatsapp";

describe("whatsapp helpers", () => {
  it("formats a Colombian number for reading", () => {
    expect(formatWhatsapp("+573001234567")).toBe("+57 300 123 4567");
  });

  it("builds the wa.me link without symbols", () => {
    expect(whatsappLink("+573001234567")).toBe("https://wa.me/573001234567");
  });

  it("drops the country code for the input", () => {
    expect(nationalNumber("+573001234567")).toBe("3001234567");
    expect(nationalNumber(null)).toBe("");
  });
});
