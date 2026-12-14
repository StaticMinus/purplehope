import { useEffect } from "react";

const SITE = "Purple Hope Women Empowerment Initiative Nigeria";

export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Restoring Dignity`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
