"use server";

import type { MemoryPhoto } from "@/lib/memories";
import {
  MEMORY_PHOTOS_BUCKET,
  memoryPhotoAlt,
  memoryPhotoUrl,
} from "@/lib/memories-server";
import { createAdminClient } from "@/lib/supabase/admin";

export type AddMemoryState = {
  status: "idle" | "success" | "error";
  message?: string;
  photo?: MemoryPhoto;
};

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
]);

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getFile(formData: FormData, key: string) {
  const value = formData.get(key);
  if (!value || typeof value === "string") return null;
  if (!value.size) return null;
  return value;
}

function fileExtension(name: string, type: string) {
  const fromName = name.split(".").pop()?.toLowerCase();
  if (fromName && fromName.length <= 5) return fromName;
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type === "image/gif") return "gif";
  return "bin";
}

export async function addMemoryPhoto(
  _prevState: AddMemoryState,
  formData: FormData,
): Promise<AddMemoryState> {
  const uploaderName = getString(formData, "name");
  const photo = getFile(formData, "photo");

  if (!photo) {
    return { status: "error", message: "Please choose a photo to add." };
  }

  if (!ALLOWED_PHOTO_TYPES.has(photo.type)) {
    return {
      status: "error",
      message: "Please choose an image file (JPG, PNG, WEBP, or GIF).",
    };
  }

  if (photo.size > MAX_PHOTO_BYTES) {
    return {
      status: "error",
      message: "Photo is too large. Please use an image under 5MB.",
    };
  }

  if (uploaderName.length > 80) {
    return { status: "error", message: "That name is a bit too long." };
  }

  try {
    const supabase = createAdminClient();
    const id = crypto.randomUUID();
    const storagePath = `memories/${id}.${fileExtension(photo.name, photo.type)}`;
    const bytes = Buffer.from(await photo.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(MEMORY_PHOTOS_BUCKET)
      .upload(storagePath, bytes, {
        contentType: photo.type,
        upsert: false,
      });

    if (uploadError) {
      return {
        status: "error",
        message:
          "Could not upload the photo. The memory photo storage may not be set up yet.",
      };
    }

    const { error: insertError } = await supabase.from("memories").insert({
      storage_path: storagePath,
      uploader_name: uploaderName || null,
    });

    if (insertError) {
      await supabase.storage.from(MEMORY_PHOTOS_BUCKET).remove([storagePath]);
      return {
        status: "error",
        message:
          "Could not save the photo. The memories table may not be set up yet.",
      };
    }

    // The memories page is dynamic, so it reads fresh rows on every visit.
    // Revalidating here would refresh the page and drop the optimistic photo.
    return {
      status: "success",
      photo: {
        id,
        src: memoryPhotoUrl(storagePath),
        alt: memoryPhotoAlt(uploaderName || null),
      },
    };
  } catch (error) {
    const messageText =
      error instanceof Error ? error.message : "Something went wrong.";
    return {
      status: "error",
      message: messageText.includes("SUPABASE_SERVICE_ROLE_KEY")
        ? "The memory deck is not connected yet. Please add the Supabase service role key."
        : "Could not add your photo right now. Please try again.",
    };
  }
}
