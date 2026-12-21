"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { XIcon } from "@/components/ui/Icons";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: "md" | "xl";
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, size = "md", children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ocean-950/75 backdrop-blur-xs"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`relative z-10 flex w-full flex-col overflow-hidden bg-white shadow-2xl outline-none ${
              size === "xl"
                ? "h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] sm:h-[88dvh] sm:max-w-5xl sm:rounded-3xl sm:pt-0"
                : "h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:h-auto sm:max-h-[90dvh] sm:max-w-lg sm:rounded-3xl sm:pt-0 sm:pb-0"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="absolute top-[max(0.875rem,env(safe-area-inset-top))] right-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-ocean-900/10 bg-white/95 text-ink-900 shadow-md backdrop-blur-xs transition hover:bg-brand-50 hover:text-brand-600 sm:top-3.5"
            >
              <XIcon className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
