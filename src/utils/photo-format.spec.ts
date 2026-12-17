import { detectPhotoMimeType, isSupportedPhoto } from "./photo-format";

function bytes(...parts: (number[] | string)[]): Uint8Array {
  return new Uint8Array(parts.flatMap((part) => (typeof part === "string" ? [...part].map((char) => char.charCodeAt(0)) : part)));
}

describe("detectPhotoMimeType", () => {
  it("recognizes the supported photo formats", () => {
    expect(detectPhotoMimeType(bytes([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(detectPhotoMimeType(bytes([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("image/png");
    expect(detectPhotoMimeType(bytes("RIFF", [0, 0, 0, 0], "WEBP"))).toBe("image/webp");
    expect(detectPhotoMimeType(bytes([0, 0, 0, 0x18], "ftyp", "heic"))).toBe("image/heic");
    expect(detectPhotoMimeType(bytes([0, 0, 0, 0x18], "ftyp", "mif1"))).toBe("image/heic");
  });

  it("recognizes AVIF", () => {
    expect(detectPhotoMimeType(bytes([0, 0, 0, 0x20], "ftyp", "avif", [0, 0, 0, 0], "avifmif1"))).toBe("image/avif");
  });

  it("rejects GIF and unknown files", async () => {
    expect(detectPhotoMimeType(bytes("GIF89a"))).toBeNull();
    expect(await isSupportedPhoto(new Blob([bytes("GIF89a") as BlobPart], { type: "image/jpeg" }))).toBe(false);
  });
});
