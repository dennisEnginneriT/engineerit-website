import { useLayoutEffect } from "react";

/**
 * Sheets are `position: sticky` so each new one slides over the last. A sheet
 * taller than the viewport needs a negative `top` (viewport − height) so it
 * only sticks once its *bottom* is reached — otherwise its lower half would be
 * covered before anyone could read it.
 *
 * Because a stuck sheet can sit underneath the next one, keyboard focus could
 * land on a hidden control (e.g. Shift+Tab back into a covered sheet). On
 * focus we check for that and scroll the sheet back to its natural position.
 */
export function useStickyStack() {
  useLayoutEffect(() => {
    const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-sheet]"));
    if (!sheets.length) return;

    const update = () => {
      const vh = window.innerHeight;
      for (const sheet of sheets) {
        sheet.style.setProperty("--stick", `${Math.min(0, vh - sheet.offsetHeight)}px`);
      }
    };

    const onFocus = (e: FocusEvent) => {
      const el = e.target instanceof HTMLElement ? e.target : null;
      const sheet = el?.closest<HTMLElement>("[data-sheet]");
      if (!el || !sheet) return;
      const index = sheets.indexOf(sheet);
      const next = sheets[index + 1];
      const box = el.getBoundingClientRect();
      if (!next || next.getBoundingClientRect().top >= box.bottom) return;
      // Covered: scroll so the element sits at its in-flow position, a third down.
      const anchor = sheet.previousElementSibling as HTMLElement | null;
      const flowTop = (anchor ?? sheet).getBoundingClientRect().top + window.scrollY;
      const offset = box.top - sheet.getBoundingClientRect().top;
      window.scrollTo({ top: flowTop + offset - window.innerHeight / 3, behavior: "auto" });
    };

    update();
    const ro = new ResizeObserver(update);
    sheets.forEach((sheet) => ro.observe(sheet));
    window.addEventListener("resize", update);
    document.addEventListener("focusin", onFocus);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
}
