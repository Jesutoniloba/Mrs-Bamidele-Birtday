import { MEMORY_PHOTOS, type MemoryPhoto } from "@/lib/memories";
import { createAdminClient } from "@/lib/supabase/admin";
import type { MemoryRow } from "@/types/db";

export const MEMORY_PHOTOS_BUCKET = "memory-photos";

export function memoryPhotoUrl(storagePath: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) return "";
  return `${baseUrl}/storage/v1/object/public/${MEMORY_PHOTOS_BUCKET}/${storagePath}`;
}

export function memoryPhotoAlt(uploaderName: string | null): string {
  return uploaderName
    ? `A memory shared by ${uploaderName}`
    : "A memory shared by a friend";
}

/**
 * Curated photos first, then guest uploads oldest-to-newest so the deck keeps
 * its curated order and new arrivals land at the end.
 */
export async function getMemoryPhotos(): Promise<MemoryPhoto[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("memories")
      .select("id, storage_path, uploader_name, created_at")
      .order("created_at", { ascending: true });

    if (error || !data) return MEMORY_PHOTOS;

    const uploaded = (data as MemoryRow[]).map((row) => ({
      id: row.id,
      src: memoryPhotoUrl(row.storage_path),
      alt: memoryPhotoAlt(row.uploader_name),
    }));

    return [...MEMORY_PHOTOS, ...uploaded];
  } catch {
    // Supabase not configured or unreachable: fall back to the curated deck.
    return MEMORY_PHOTOS;
  }
}
