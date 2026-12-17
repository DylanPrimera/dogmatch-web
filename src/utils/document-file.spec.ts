import { attemptsLabel, documentFileError, documentTypeLabel, fileSizeLabel } from "./document-file";

function file(name: string, type: string, size: number): File {
  const value = new File(["x"], name, { type });
  Object.defineProperty(value, "size", { value: size });
  return value;
}

describe("documentFileError", () => {
  it("accepts photos and PDFs up to 10 MB", () => {
    expect(documentFileError(file("carne.pdf", "application/pdf", 2_400_000))).toBeNull();
    expect(documentFileError(file("carne.jpg", "image/jpeg", 10 * 1024 * 1024))).toBeNull();
  });

  it("names the file that cannot be used", () => {
    const message = "«carne-luna.docx» no se puede usar. Sube una foto o un PDF de hasta 10 MB.";
    expect(documentFileError(file("carne-luna.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", 100))).toBe(message);
    expect(documentFileError(file("grande.pdf", "application/pdf", 10 * 1024 * 1024 + 1))).toBe(
      "«grande.pdf» no se puede usar. Sube una foto o un PDF de hasta 10 MB.",
    );
  });
});

describe("labels", () => {
  it("formats the size like the mockup", () => {
    expect(fileSizeLabel(2.4 * 1024 * 1024)).toBe("2,4 MB");
    expect(fileSizeLabel(300 * 1024)).toBe("0,3 MB");
  });

  it("names the document types", () => {
    expect(documentTypeLabel("VACCINATION_CARD")).toBe("Carné de vacunas");
    expect(documentTypeLabel("PEDIGREE")).toBe("Pedigrí");
  });

  it("counts the attempts left", () => {
    expect(attemptsLabel(3)).toBe("Te quedan 3 intentos.");
    expect(attemptsLabel(1)).toBe("Te queda 1 intento.");
  });
});
