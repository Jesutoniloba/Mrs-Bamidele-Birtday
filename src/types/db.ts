export type Wish = {
  id: string;
  sender_name: string | null;
  message: string;
  is_anonymous: boolean;
  photo_path: string | null;
  created_at: string;
};

export type MemoryRow = {
  id: string;
  storage_path: string;
  uploader_name: string | null;
  created_at: string;
};

export type Profile = {
  id: string;
  is_celebrant: boolean;
  display_name: string | null;
  created_at: string;
};
