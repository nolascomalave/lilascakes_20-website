"use client";

import { useTheme } from "next-themes";
import { Toaster as SonnerToaster } from "sonner";

export default function Toaster() {
  const { theme } = useTheme();

  return (
    <SonnerToaster
      theme={(theme as "light" | "dark" | "system") ?? "system"}
      position="bottom-right"
      closeButton
      toastOptions={{
        style: {
          background: "var(--background)",
          color: "var(--foreground)",
          border: "1px solid var(--line)",
        },
        classNames: {
          description: "text-foreground/60",
          actionButton: "bg-primary text-background",
          cancelButton: "bg-surface text-foreground",
        },
      }}
    />
  );
}
