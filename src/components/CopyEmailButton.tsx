"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CopyEmailButtonProps {
  email: string;
  className?: string;
  copiedLabel?: string;
}

const DEFAULT_BUTTON_CLASSES =
  "bg-white/10 hover:bg-white/15 border border-white/15 text-inverse-on-surface dark:bg-surface-container dark:hover:bg-surface-container-high dark:border-outline-variant/40 dark:text-on-surface font-code text-label-md px-5 py-3 rounded-full hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-inverse-surface dark:focus-visible:ring-offset-surface";

/**
 * Interactive email copy button island for server-rendered contact sections.
 */
export function CopyEmailButton({
  email,
  className,
  copiedLabel = "Copied to clipboard!",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current !== null) {
        clearTimeout(resetTimeoutRef.current);
        resetTimeoutRef.current = null;
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (resetTimeoutRef.current !== null) {
        clearTimeout(resetTimeoutRef.current);
      }
      resetTimeoutRef.current = setTimeout(() => {
        setCopied(false);
        resetTimeoutRef.current = null;
      }, 2000);
    } catch {
      // Clipboard writes can fail when permission is denied or context is insecure.
    }
  };

  return (
    <button
      type="button"
      className={cn(DEFAULT_BUTTON_CLASSES, className)}
      onClick={handleCopyEmail}
    >
      <span>{copied ? copiedLabel : email}</span>
      {copied ? (
        <Check className="w-4 h-4 text-emerald-400 dark:text-secondary" />
      ) : (
        <Copy className="w-4 h-4 text-inverse-on-surface/70 dark:text-outline" />
      )}
    </button>
  );
}

export default CopyEmailButton;
