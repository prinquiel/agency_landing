import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';

const MUTED = '#444444';

const WORDS = [
  { text: 'Same', color: '#ffffff' },
  { text: 'team.', color: '#ffffff' },
  { text: 'Fewer', color: '#949494' },
  { text: 'manual', color: '#949494' },
  { text: 'hours.', color: '#949494' },
  { text: 'More', color: '#3d6df5' },
  { text: 'of', color: '#3d6df5' },
  { text: 'what', color: '#3d6df5' },
  { text: 'matters.', color: '#3d6df5' },
];

function ScrollColorWord({ word, index, activeCount }) {
  const isActive = index < activeCount;

  return (
    <span
      className="transition-colors duration-300 ease-out"
      style={{ color: isActive ? word.color : MUTED }}
    >
      {word.text}
      {index < WORDS.length - 1 ? ' ' : ''}
    </span>
  );
}

export default function Outcomes() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [activeCount, setActiveCount] = useState(reduceMotion ? WORDS.length : 0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.72', 'end 0.58'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reduceMotion) return;
    const progress = Math.min(1, latest * 1.45);
    setActiveCount(Math.min(WORDS.length, Math.ceil(progress * WORDS.length)));
  });

  return (
    <section
      ref={sectionRef}
      className="flex min-h-[72vh] items-center border-b border-[#1a1a1a] px-6 py-24"
    >
      <div className="mx-auto w-full max-w-5xl text-center">
        <div className="mb-14 flex items-center justify-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#666]">04</span>
          <span className="h-px w-16 bg-[#333]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#666]">The outcome</span>
        </div>

        <p className="mx-auto max-w-4xl font-black text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl">
          {WORDS.map((word, index) => (
            <ScrollColorWord
              key={`${word.text}-${index}`}
              word={word}
              index={index}
              activeCount={activeCount}
            />
          ))}
        </p>

        <p
          className="mx-auto mt-8 max-w-md leading-relaxed text-body transition-opacity duration-700"
          style={{ opacity: activeCount >= WORDS.length ? 1 : 0.35 }}
        >
          We don&apos;t sell a menu of services. We look at how your business actually runs, then
          build the one or two automations that move the needle.
        </p>
      </div>
    </section>
  );
}
