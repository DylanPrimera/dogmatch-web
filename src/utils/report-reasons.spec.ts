import { reportReasonLabel, reportReasons } from "./report-reasons";

describe("reportReasons", () => {
  it("lists the six reasons in the mockup order", () => {
    expect(reportReasons.map((reason) => reason.label)).toEqual([
      "Perfil o fotos falsas",
      "Raza o documentos falsos",
      "Venta de cachorros o cobro",
      "Acoso o mensajes ofensivos",
      "Maltrato animal",
      "Otro",
    ]);
    expect(reportReasonLabel("PUPPY_SALE_OR_PAYMENT")).toBe("Venta de cachorros o cobro");
  });
});
