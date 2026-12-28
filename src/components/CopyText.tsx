"use client";

import { useState } from "react";

/** Copies `text`. With `show`, the text itself is part of the button. */
const CopyText = ({
  text,
  label,
  show,
}: {
  text: string;
  label: string;
  show?: boolean;
}) => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="hover-hot flex flex-wrap items-baseline gap-x-4 py-1.5"
      >
        {show ? <span className="font-medium">{text}</span> : null}
        <span className="text-soft">
          {status === "copied" ? "Copied" : "Copy"}
          <span className="sr-only"> {label}</span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {status === "copied" ? `${label} copied` : null}
        {status === "failed" ? `Could not copy. ${label}: ${text}` : null}
      </span>
    </>
  );
};

export default CopyText;
