import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const LINES = [
  { text: 'AI agents', className: 'text-white' },
  { text: 'for every', className: 'text-white' },
  { text: 'business.', className: 'text-[#3d6df5]' },
];

const CHAR_DELAY = 58;
const START_DELAY = 350;

function buildFlatChars() {
  const chars = [];

  LINES.forEach((line, lineIndex) => {
    [...line.text].forEach((ch) => {
      chars.push({ ch, className: line.className, lineIndex });
    });

    if (lineIndex < LINES.length - 1) {
      chars.push({ ch: '', className: line.className, lineIndex, isBreak: true });
    }
  });

  return chars;
}

const FLAT_CHARS = buildFlatChars();

function renderTypedChars(count) {
  const visible = FLAT_CHARS.slice(0, count);
  const lines = LINES.map(() => []);

  visible.forEach((item) => {
    if (item.isBreak) return;
    lines[item.lineIndex].push(item.ch);
  });

  return lines.map((lineChars, index) => (
    <span key={LINES[index].text}>
      {index > 0 && <br />}
      <span className={LINES[index].className}>{lineChars.join('')}</span>
    </span>
  ));
}

function cursorClassName(count) {
  if (count === 0) return 'text-white';

  const last = FLAT_CHARS[Math.min(count, FLAT_CHARS.length) - 1];
  if (last?.isBreak) {
    return LINES[Math.min(last.lineIndex + 1, LINES.length - 1)].className;
  }

  return last?.className ?? 'text-white';
}

export default function TypewriterTitle({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const total = FLAT_CHARS.length;
  const [count, setCount] = useState(reduceMotion ? total : 0);
  const [started, setStarted] = useState(reduceMotion);

  const done = count >= total;
  const cursorColor = useMemo(() => cursorClassName(count), [count]);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const startTimer = window.setTimeout(() => setStarted(true), START_DELAY);
    return () => window.clearTimeout(startTimer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!started || reduceMotion || done) return undefined;

    const timer = window.setTimeout(() => {
      setCount((current) => current + 1);
    }, CHAR_DELAY);

    return () => window.clearTimeout(timer);
  }, [started, count, done, reduceMotion]);

  return (
    <h1
      className={`relative font-black text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase ${className}`}
    >
      <span className="invisible block select-none" aria-hidden="true">
        {LINES.map((line, index) => (
          <span key={line.text}>
            {index > 0 && <br />}
            <span className={line.className}>{line.text}</span>
          </span>
        ))}
        <span className="typewriter-cursor" />
      </span>

      <span className="absolute inset-0" aria-hidden="true">
        {renderTypedChars(count)}
        {started && (
          <span className={`typewriter-cursor ${cursorColor}`} />
        )}
      </span>

      <span className="sr-only">AI agents for every business.</span>
    </h1>
  );
}
