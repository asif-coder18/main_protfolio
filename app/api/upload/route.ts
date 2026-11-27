import { NextRequest, NextResponse } from "next/server";
import { getStorage, STORAGE_BUCKET_ID, ENDPOINT, PROJECT_ID, ID } from "@/lib/appwrite";
import { requireAuth, unauthorizedResponse } from "@/lib/auth";
import { Permission, Role } from "node-appwrite";
import { InputFile } from "node-appwrite/file";

export async function POST(req: NextRequest) {
  const user = await requireAuth(req);
  if (!user) return unauthorizedResponse();

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const isImage = file.type.startsWith("image/");
    if (!isImage && file.type !== "application/pdf") {
      return NextResponse.json({ error: "Invalid file type. Please upload an image or PDF." }, { status: 400 });
    }

    // 50MB maximum limit on server route
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json({ error: "File too large (max 50MB)" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const inputFile = InputFile.fromBuffer(buffer, file.name);

    const storage = getStorage();
    const uploaded = await storage.createFile(
      STORAGE_BUCKET_ID,
      ID.unique(),
      inputFile,
      [Permission.read(Role.any())]
    );

    // Build the public URL for the file
    const url = `${ENDPOINT}/storage/buckets/${STORAGE_BUCKET_ID}/files/${uploaded.$id}/view?project=${PROJECT_ID}`;

    return NextResponse.json({ url, fileId: uploaded.$id });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Upload failed";
    console.error("Appwrite Upload Error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
