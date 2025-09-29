// src/lib/upload.js
import axios from "axios";

const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

if (!CLOUD || !PRESET) {
  // We throw on import so developer sees immediately if env is missing
  throw new Error(
    "Missing VITE_CLOUDINARY_CLOUD_NAME or VITE_CLOUDINARY_UPLOAD_PRESET in your .env"
  );
}

/**
 * uploadFile(file, onProgress?)
 * - file: File object from input[type=file]
 * - onProgress: optional callback(percentNumber 0..100)
 *
 * Returns: Promise<string> => secure_url
 */
export async function uploadFile(file, onProgress) {
  if (!file) throw new Error("No file provided");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", PRESET); // must be unsigned preset name

  try {
    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`,
      formData,
      {
        onUploadProgress: (ev) => {
          if (!onProgress) return;
          const percent = Math.round((ev.loaded * 100) / (ev.total || 1));
          onProgress(percent);
        },
      }
    );

    if (!res?.data?.secure_url) {
      throw new Error("Cloudinary did not return secure_url");
    }

    return res.data.secure_url;
  } catch (err) {
    // Build a helpful message
    const msg =
      err?.response?.data?.error?.message ||
      err?.response?.data?.message ||
      err.message ||
      "Cloudinary upload failed";
    console.error("Cloudinary upload failed:", err?.response?.data || err);
    throw new Error(msg);
  }
}
