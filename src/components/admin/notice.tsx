export function NoticeBanner({ notice }: { notice: { tone: "success" | "error"; text: string } | null }) {
  if (!notice) return null;
  return (
    <p
      role="status"
      className={`rounded-2xl px-4 py-3 text-sm font-medium ${
        notice.tone === "success" ? "bg-[#e7f6ec] text-[#17663a]" : "bg-[#fde8e1] text-[#9a3412]"
      }`}
    >
      {notice.text}
    </p>
  );
}
