import { getUploadSignature } from "@/actions/uploads/get-upload-signature";
import type { UploadKind } from "@/interfaces/uploads";

export const maxUploadBytes = 10 * 1024 * 1024;

export type UploadResult = { publicId: string } | { errorCode: string };

function errorCodeFor(status: number): string {
  return status === 400 ? "FILE_TYPE_NOT_ALLOWED" : "UPLOAD_FAILED";
}

export async function uploadToCloudinary(file: File, kind: UploadKind): Promise<UploadResult> {
  if (file.size > maxUploadBytes) return { errorCode: "FILE_TOO_LARGE" };
  const signed = await getUploadSignature(kind);
  if (!signed.ok) return { errorCode: signed.error.code };
  const signature = signed.data;
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || signature.cloudName;
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", signature.apiKey);
  body.append("timestamp", String(signature.timestamp));
  body.append("signature", signature.signature);
  body.append("public_id", signature.publicId);
  body.append("upload_preset", signature.uploadPreset);
  if (signature.type === "authenticated") body.append("type", signature.type);
  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${signature.resourceType}/upload`, {
      method: "POST",
      body,
    });
    if (!response.ok) return { errorCode: errorCodeFor(response.status) };
    return { publicId: signature.publicId };
  } catch {
    return { errorCode: "UPLOAD_FAILED" };
  }
}
