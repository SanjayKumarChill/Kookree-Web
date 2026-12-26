"use client";

import { useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/browser";

export function ImageDrop({
  label,
  hint,
  value,
  preview,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  preview: boolean;
  onChange: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file, such as a PNG or JPG.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      if (preview) {
        const reader = new FileReader();
        const dataUrl = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("Could not read that image."));
          reader.readAsDataURL(file);
        });
        onChange(dataUrl);
        return;
      }

      const supabase = createBrowserSupabase();
      if (!supabase) throw new Error("Image upload is not connected yet.");
      const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      const { error: uploadError } = await supabase.storage.from("media").upload(path, file, { upsert: false });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("media").getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The image could not be uploaded.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <p className="mt-1 text-sm text-muted">{hint}</p>
      <label
        className="mt-3 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-black/20 bg-white px-4 py-6 text-center"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          void handleFile(event.dataTransfer.files[0]);
        }}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="max-h-28 w-auto max-w-full object-contain" />
        ) : (
          <span className="text-sm text-muted">Drop an image here, or click to choose a file</span>
        )}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />
      </label>
      {busy ? <p className="mt-2 text-sm text-muted">Uploading image…</p> : null}
      {error ? <p className="mt-2 text-sm text-ember">{error}</p> : null}
      {value ? (
        <button type="button" className="mt-2 text-sm font-semibold text-periwinkle" onClick={() => onChange("")}>
          Remove image
        </button>
      ) : null}
    </div>
  );
}
