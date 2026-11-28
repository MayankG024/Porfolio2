import { useEffect, useState } from "react";

interface BlurTextProps {
  text: string;
  trigger?: boolean;
  delay?: number; // ms before the first glyph starts resolving
  className?: string;
  style?: React.CSSProperties;
}

// Soft-focus reveal: each glyph resolves out of a blur, staggered left → right (keyframes in index.css).
export default function BlurText({ text, trigger = false, delay = 0, className = "", style = {} }: BlurTextProps) {
  const [on, setOn] = useState(trigger);
  useEffect(() => {
    if (trigger) setOn(true);
  }, [trigger]);

  // whole string resolves in ~0.7s regardless of length
  const step = Math.min(38, 700 / Math.max(text.length, 1));
  let i = 0;

  return (
    <span className={className} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            {/* words stay unbreakable so long titles still wrap between words */}
            <span className="whitespace-nowrap">
              {[...word].map((c, k) => (
                <span key={k} className={on ? "blur-in" : "blur-wait"} style={{ animationDelay: `${delay + i++ * step}ms` }}>
                  {c}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
