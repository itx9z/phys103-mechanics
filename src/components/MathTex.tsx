import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  display?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({ tex, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        className={`math-block-scroll ${className}`.trim()}
        dir="ltr"
        role="region"
        aria-label={`معادلة رياضية: ${tex}`}
        tabIndex={0}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  const allowWrap = tex.length > 36;
  return (
    <span
      className={`math-inline ${allowWrap ? 'math-inline--wrap' : ''} ${className}`.trim()}
      dir="ltr"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Arabic prose containing inline KaTeX ($...$) and isolated LTR terms ([[...]])
 * with strict bidirectional isolation so mixed Arabic + English + Equations never scramble.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  const tokens = useMemo(() => {
    const regex = /(\$[^$]+\$|\[\[[^\]]+\]\])/g;
    const parts = text.split(regex);
    return parts.filter((part) => part.length > 0);
  }, [text]);

  return (
    <span className={className}>
      {tokens.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathTex key={idx} tex={part.slice(1, -1)} />;
        }
        if (part.startsWith('[[') && part.endsWith(']]') && part.length > 4) {
          return (
            <bdi key={idx} dir="ltr" className="ltr-term">
              {part.slice(2, -2)}
            </bdi>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
