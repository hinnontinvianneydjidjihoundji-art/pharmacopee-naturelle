"use client";

import { useEffect } from "react";

export default function MediaProtection() {
  useEffect(() => {
    const blockContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("img, video")) {
        event.preventDefault();
      }
    };

    const blockDrag = (event: DragEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("img, video")) {
        event.preventDefault();
      }
    };

    const blockCopyFromMedia = (event: ClipboardEvent) => {
      const selection = window.getSelection();
      const node = selection?.anchorNode?.parentElement;
      if (node?.closest("img, video")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("dragstart", blockDrag);
    document.addEventListener("copy", blockCopyFromMedia);

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("dragstart", blockDrag);
      document.removeEventListener("copy", blockCopyFromMedia);
    };
  }, []);

  return null;
}
