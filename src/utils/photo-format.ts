export const acceptedPhotoTypes = "image/jpeg,image/png,image/webp,image/heic,image/heif,image/avif,.jpg,.jpeg,.png,.webp,.heic,.heif,.avif";

const headerBytes = 64;

const heicBrands = new Set(["heic", "heix", "hevc", "hevx", "heim", "heis", "hevm", "hevs", "mif1", "msf1"]);
const avifBrands = new Set(["avif", "avis"]);

function ascii(bytes: Uint8Array, start: number, end: number): string {
  return String.fromCharCode(...bytes.subarray(start, end));
}

function startsWith(bytes: Uint8Array, signature: number[]): boolean {
  return signature.every((byte, index) => bytes[index] === byte);
}

function isoBrands(bytes: Uint8Array): string[] {
  if (bytes.length < 12 || ascii(bytes, 4, 8) !== "ftyp") return [];
  const brands = [ascii(bytes, 8, 12)];
  for (let offset = 16; offset + 4 <= bytes.length; offset += 4) brands.push(ascii(bytes, offset, offset + 4));
  return brands;
}

export function detectPhotoMimeType(bytes: Uint8Array): string | null {
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (bytes.length >= 12 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "image/webp";
  const brands = isoBrands(bytes);
  if (brands.some((brand) => avifBrands.has(brand))) return "image/avif";
  if (brands.some((brand) => heicBrands.has(brand))) return "image/heic";
  return null;
}

export async function isSupportedPhoto(file: Blob): Promise<boolean> {
  const header = new Uint8Array(await file.slice(0, headerBytes).arrayBuffer());
  return detectPhotoMimeType(header) !== null;
}
