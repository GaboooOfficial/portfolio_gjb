import { useLayoutEffect, useRef } from "react";
import clsx from "clsx";

/**
 * Renders text on one line and scales its font-size so it fills
 * the full width of its container exactly (re-fits on resize and font load).
 */
export function FitText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const text = textRef.current;
    if (!wrap || !text) return;

    const BASE = 100;
    const fit = () => {
      text.style.fontSize = `${BASE}px`;
      const ratio = wrap.clientWidth / text.scrollWidth;
      text.style.fontSize = `${BASE * ratio}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    document.fonts?.ready.then(fit); // re-fit once Switzer has loaded
    return () => ro.disconnect();
  }, [children]);

  return (
    <div ref={wrapRef} className="w-full">
      <span
        ref={textRef}
        className={clsx("inline-block whitespace-nowrap", className)}
      >
        {children}
      </span>
    </div>
  );
}
