import { maxUploadBytes, uploadToCloudinary } from "./cloudinary-upload";

const getUploadSignature = vi.fn();

vi.mock("@/actions/uploads/get-upload-signature", () => ({
  getUploadSignature: (kind: string) => getUploadSignature(kind),
}));

const signature = {
  cloudName: "dogmatch",
  apiKey: "key-1",
  timestamp: 1765300000,
  signature: "abc123",
  publicId: "dogmatch/users/u1/photos/p1",
  uploadPreset: "dog_photos",
  resourceType: "image",
  type: "upload",
};

function photo(size = 1024, name = "luna.jpg"): File {
  const file = new File(["x"], name, { type: "image/jpeg" });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

describe("uploadToCloudinary", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    getUploadSignature.mockReset();
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "dogmatch");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("sends the signed parameters exactly as Nest returned them", async () => {
    getUploadSignature.mockResolvedValue({ ok: true, data: signature });
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ public_id: signature.publicId }), { status: 200 }));
    const file = photo();

    const result = await uploadToCloudinary(file, "DOG_PHOTO");

    expect(result).toEqual({ publicId: signature.publicId });
    expect(getUploadSignature).toHaveBeenCalledWith("DOG_PHOTO");
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.cloudinary.com/v1_1/dogmatch/image/upload");
    const body = init.body as FormData;
    expect(body.get("file")).toBe(file);
    expect(body.get("api_key")).toBe("key-1");
    expect(body.get("timestamp")).toBe("1765300000");
    expect(body.get("signature")).toBe("abc123");
    expect(body.get("public_id")).toBe(signature.publicId);
    expect(body.get("upload_preset")).toBe("dog_photos");
    expect(body.has("type")).toBe(false);
    expect(body.has("folder")).toBe(false);
  });

  it("adds the delivery type for documents", async () => {
    getUploadSignature.mockResolvedValue({ ok: true, data: { ...signature, type: "authenticated" } });
    fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));
    await uploadToCloudinary(photo(), "VERIFICATION_DOCUMENT");
    const body = (fetchMock.mock.calls[0] as [string, RequestInit])[1].body as FormData;
    expect(body.get("type")).toBe("authenticated");
  });

  it("rejects files over 10 MB before asking for a signature", async () => {
    const result = await uploadToCloudinary(photo(maxUploadBytes + 1), "DOG_PHOTO");
    expect(result).toEqual({ errorCode: "FILE_TOO_LARGE" });
    expect(getUploadSignature).not.toHaveBeenCalled();
  });

  it("translates a Cloudinary error into a code the screen can show", async () => {
    getUploadSignature.mockResolvedValue({ ok: true, data: signature });
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ error: { message: "Invalid image file" } }), { status: 400 }));
    expect(await uploadToCloudinary(photo(), "DOG_PHOTO")).toEqual({ errorCode: "FILE_TYPE_NOT_ALLOWED" });
    fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
    expect(await uploadToCloudinary(photo(), "DOG_PHOTO")).toEqual({ errorCode: "UPLOAD_FAILED" });
    fetchMock.mockRejectedValue(new TypeError("offline"));
    expect(await uploadToCloudinary(photo(), "DOG_PHOTO")).toEqual({ errorCode: "UPLOAD_FAILED" });
  });

  it("passes on the API error when the signature fails", async () => {
    getUploadSignature.mockResolvedValue({ ok: false, error: { code: "UNAUTHENTICATED" } });
    expect(await uploadToCloudinary(photo(), "DOG_PHOTO")).toEqual({ errorCode: "UNAUTHENTICATED" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
