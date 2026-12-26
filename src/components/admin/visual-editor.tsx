"use client";

import { useEffect, useRef } from "react";

const actions = [
  { label: "Bold", command: "bold" },
  { label: "Italic", command: "italic" },
  { label: "Heading", command: "formatBlock", value: "h2" },
  { label: "Subheading", command: "formatBlock", value: "h3" },
  { label: "Bullets", command: "insertUnorderedList" },
  { label: "Numbers", command: "insertOrderedList" },
  { label: "Quote", command: "formatBlock", value: "blockquote" },
  { label: "Paragraph", command: "formatBlock", value: "p" },
];

export function VisualEditor({
  value,
  onChange,
  label = "Article text",
}: {
  value: string;
  onChange: (html: string) => void;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || "<p></p>";
    }
  }, [value]);

  function run(command: string, commandValue?: string) {
    ref.current?.focus();
    document.execCommand(command, false, commandValue);
    onChange(ref.current?.innerHTML ?? "");
  }

  function addLink() {
    const url = window.prompt("Paste the web address for this link");
    if (!url) return;
    run("createLink", url);
  }

  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <p className="mt-1 text-sm text-muted">Write normally. Use the buttons to add headings, lists, or emphasis. No special codes are needed.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className="min-h-11 rounded-full border border-black/10 bg-white px-3 text-sm font-semibold"
            onClick={() => run(action.command, action.value)}
          >
            {action.label}
          </button>
        ))}
        <button type="button" className="min-h-11 rounded-full border border-black/10 bg-white px-3 text-sm font-semibold" onClick={addLink}>
          Link
        </button>
      </div>
      <div
        ref={ref}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        className="prose-kookree mt-3 min-h-56 rounded-[24px] border border-black/10 bg-white px-4 py-4 text-sm leading-7 outline-none"
        onInput={() => onChange(ref.current?.innerHTML ?? "")}
        suppressContentEditableWarning
      />
    </div>
  );
}
