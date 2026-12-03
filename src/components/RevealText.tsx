import React, { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';

export interface RevealTextProps {
  text: string;
  as?: HeadingTag;
  className?: string;
  delay?: number;
  charDuration?: number;
  maxSweep?: number;
  once?: boolean;
  amount?: number;
  immediate?: boolean;
  /** 'dark' for text on light backgrounds, 'light' for white text on dark/blue backgrounds */
  tone?: 'dark' | 'light';
  /** Final settled hex/rgb color after the colorful wave passes */
  finalColor?: string;
  /** Enable vibrant Jack & Jill pastel color prism wave during reveal */
  colorful?: boolean;
}

// Vibrant accent palette from the Jack & Jill reference video
const VIDEO_SPECTRUM_PALETTE = [
  '#00ccfa', // Signal Cyan
  '#92adfe', // Periwinkle
  '#ff83e4', // Bubblegum Pink
  '#ffd862', // Mango Gold
  '#27d271', // Mint Green
  '#ffa66b', // Warm Peach
];

// Thai combining marks (upper/lower vowels, tone marks, thanthakhat, sara am \u0E33)
const THAI_COMBINING_RE = /^[\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]+$/;
const HAS_THAI_RE = /[\u0E00-\u0E7F]/;

interface SegmenterInstance {
  segment: (input: string) => Iterable<{ segment: string }>;
}

type SegmenterConstructor = new (
  locale: string,
  options: { granularity: 'grapheme' | 'word' }
) => SegmenterInstance;

function getSegmenter(granularity: 'grapheme' | 'word'): SegmenterInstance | null {
  const Ctor = (Intl as unknown as { Segmenter?: SegmenterConstructor }).Segmenter;
  if (!Ctor) return null;
  try {
    return new Ctor('th', { granularity });
  } catch {
    return null;
  }
}

function segmentGraphemes(word: string): string[] {
  const segmenter = getSegmenter('grapheme');
  const raw = segmenter
    ? Array.from(segmenter.segment(word), (s) => s.segment)
    : Array.from(word);

  const merged: string[] = [];
  for (const part of raw) {
    if (THAI_COMBINING_RE.test(part) && merged.length > 0) {
      merged[merged.length - 1] += part;
    } else {
      merged.push(part);
    }
  }
  return merged;
}

interface WordToken {
  isSpace: boolean;
  text: string;
  graphemes: { char: string; index: number }[];
}

function tokenizeText(text: string): { tokens: WordToken[]; totalGraphemes: number } {
  const chunks = text.split(/(\s+)/);
  const wordSegmenter = HAS_THAI_RE.test(text) ? getSegmenter('word') : null;
  const tokens: WordToken[] = [];
  let index = 0;

  for (const chunk of chunks) {
    if (!chunk) continue;

    if (/^\s+$/.test(chunk)) {
      tokens.push({ isSpace: true, text: chunk, graphemes: [] });
      continue;
    }

    const subWords =
      wordSegmenter && HAS_THAI_RE.test(chunk)
        ? Array.from(wordSegmenter.segment(chunk), (s) => s.segment)
        : [chunk];

    for (const word of subWords) {
      if (!word) continue;
      const chars = segmentGraphemes(word);
      const graphemes = chars.map((char) => ({ char, index: index++ }));
      tokens.push({ isSpace: false, text: word, graphemes });
    }
  }

  return { tokens, totalGraphemes: index };
}

export const RevealText: React.FC<RevealTextProps> = ({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  charDuration = 0.78,
  maxSweep = 0.92,
  once = false,
  amount = 0.12,
  immediate = false,
  tone = 'dark',
  finalColor,
  colorful = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, amount });
  const prefersReducedMotion = useReducedMotion();

  const { tokens, totalGraphemes } = useMemo(() => tokenizeText(text), [text]);
  const shouldReveal = immediate || isInView;
  const sweepDuration = Math.min(Math.max(totalGraphemes - 1, 0) * 0.032, maxSweep);

  const ghostColor = tone === 'light' ? 'rgba(255, 255, 255, 0.22)' : '#CBD5E1';
  const settledColor = finalColor ?? (tone === 'light' ? '#FFFFFF' : '#0F172A');

  const Tag = as;

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        <motion.span
          ref={ref}
          initial={{ opacity: 0 }}
          animate={shouldReveal ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35, delay, ease: 'easeOut' }}
          className="inline-block max-w-full"
        >
          {text}
        </motion.span>
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={text}>
      <span
        ref={ref}
        aria-hidden="true"
        className="inline-block max-w-full"
      >
        {tokens.map((token, tokenIdx) => {
          if (token.isSpace) {
            return <React.Fragment key={`sp-${tokenIdx}`}>{token.text}</React.Fragment>;
          }

          return (
            <span key={`w-${tokenIdx}`} className="inline-block whitespace-nowrap">
              {token.graphemes.map((g) => {
                const staggerDelay =
                  totalGraphemes <= 1 ? 0 : (g.index / (totalGraphemes - 1)) * sweepDuration;
                // Group 2-3 graphemes per color band so the spectrum wave sweeps cleanly
                const accentColor =
                  VIDEO_SPECTRUM_PALETTE[
                    Math.floor(g.index / 2) % VIDEO_SPECTRUM_PALETTE.length
                  ];

                return (
                  <motion.span
                    key={`g-${g.index}`}
                    className="inline-block"
                    initial={{
                      opacity: 0.14,
                      filter: 'blur(5px)',
                      y: 5,
                      color: ghostColor,
                    }}
                    animate={
                      shouldReveal
                        ? colorful
                          ? {
                              opacity: [0.14, 1, 1],
                              filter: ['blur(5px)', 'blur(0.5px)', 'blur(0px)'],
                              y: [5, -1, 0],
                              color: [ghostColor, accentColor, settledColor],
                            }
                          : {
                              opacity: 1,
                              filter: 'blur(0px)',
                              y: 0,
                              color: settledColor,
                            }
                        : {
                            opacity: 0.14,
                            filter: 'blur(5px)',
                            y: 5,
                            color: ghostColor,
                          }
                    }
                    transition={
                      shouldReveal
                        ? {
                            duration: charDuration,
                            delay: delay + staggerDelay,
                            times: colorful ? [0, 0.44, 1] : undefined,
                            ease: [0.22, 1, 0.36, 1],
                          }
                        : {
                            duration: 0.18,
                            delay: 0,
                          }
                    }
                  >
                    {g.char}
                  </motion.span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
};

export default RevealText;
