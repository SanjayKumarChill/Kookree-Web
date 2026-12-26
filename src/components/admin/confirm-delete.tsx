"use client";

export function ConfirmDelete({
  open,
  title,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="delete-title">
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-xl">
        <h2 id="delete-title" className="font-display text-2xl font-semibold">
          Delete this item?
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          “{title}” will be removed from the website. This cannot be undone.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-dark" onClick={onConfirm}>
            Yes, delete
          </button>
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Keep it
          </button>
        </div>
      </div>
    </div>
  );
}
