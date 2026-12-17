"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

export type WishActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: {
    name?: string;
    message?: string;
    photo?: string;
  };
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

export async function submitWish(
  _prevState: WishActionState,
  formData: FormData,
): Promise<WishActionState> {
  const name = getString(formData, "name");
  const message = getString(formData, "message");
  const photo = getFile(formData, "photo");

  const fieldErrors: WishActionState["fieldErrors"] = {};

  if (!name) {
    fieldErrors.name = "Please add your name so Mrs Abidemi Bamidele knows who this is from.";
  } else if (name.length > 80) {
    fieldErrors.name = "Name is a bit too long.";
  }

  if (!message) {
    fieldErrors.message = "Write a little message for Mrs Abidemi Bamidele.";
  } else if (message.length < 10) {
    fieldErrors.message = "Make it just a bit longer so she can feel the love.";
  } else if (message.length > 2000) {
    fieldErrors.message = "Message is too long.";
  }

  if (photo) {
    if (!ALLOWED_PHOTO_TYPES.has(photo.type)) {
      fieldErrors.photo = "Please choose an image file (JPG, PNG, WEBP, or GIF).";
    } else if (photo.size > MAX_PHOTO_BYTES) {
      fieldErrors.photo = "Photo is too large. Please use an image under 5MB.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, message: "Please fix the highlighted fields." };
  }

  try {
    const supabase = createAdminClient();
    let photoPath: string | null = null;

    if (photo) {
      const ext = fileExtension(photo.name, photo.type);
      const id = crypto.randomUUID();
      photoPath = `wishes/${id}.${ext}`;
      const bytes = Buffer.from(await photo.arrayBuffer());

      const { error: uploadError } = await supabase.storage
        .from("wish-photos")
        .upload(photoPath, bytes, {
          contentType: photo.type,
          upsert: false,
        });

      if (uploadError) {
        return {
          status: "error",
          message: "Could not upload the photo. Please try again.",
        };
      }
    }

    const { error } = await supabase.from("wishes").insert({
      sender_name: name,
      message,
      is_anonymous: false,
      photo_path: photoPath,
    });

    if (error) {
      if (photoPath) {
        await supabase.storage.from("wish-photos").remove([photoPath]);
      }
      return {
        status: "error",
        message: "Could not save your wish right now. Please try again.",
      };
    }

    revalidatePath("/celebrant");
    return { status: "success" };
  } catch (error) {
    const messageText =
      error instanceof Error ? error.message : "Something went wrong.";
    return {
      status: "error",
      message: messageText.includes("SUPABASE_SERVICE_ROLE_KEY")
        ? "The wish inbox is not connected yet. Please add the Supabase service role key."
        : "Could not save your wish right now. Please try again.",
    };
  }
}
