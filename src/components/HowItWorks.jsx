import { motion, useReducedMotion } from 'motion/react';

const STEPS = [
  {
    n: '01',
    title: 'Discovery call.',
    body: 'We map where your team is losing hours — not where AI sounds impressive. No commitment.',
    file: 'step-01.sh',
  },
  {
    n: '02',
    title: 'We build it.',
    body: 'A custom automation scoped to that exact workflow, using the tools you already run on.',
    file: 'step-02.sh',
  },
  {
    n: '03',
    title: 'You approve, it runs.',
    body: 'Nothing goes live without your sign-off. You stay the decision-maker, every time.',
    file: 'step-03.sh',
  },
];

const slideSpring = {
  type: 'spring',
  stiffness: 46,
  damping: 26,
  mass: 1.2,
};

function TerminalStepBox({ step, index }) {
  const reduceMotion = useReducedMotion();

  const box = (
    <div className="terminal-step-wrap">
      <div className="terminal-step-box">
        <div className="terminal-step-titlebar">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="flex-1 font-mono text-[10px] text-[#666]">{step.file}</span>
          <span className="font-mono text-[10px] text-[#3d6df5]">ready</span>
        </div>

        <div className="terminal-step-body">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center sm:gap-6">
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-[#3d6df5]">
                {step.n}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#777]">
                  <span className="text-[#3d6df5]">&gt;</span> {step.title.toLowerCase()}
                </p>
                <h3 className="mt-2 font-black text-lg uppercase tracking-tight text-white sm:text-xl">
                  {step.title}
                </h3>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-body sm:text-right">
              {step.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  if (reduceMotion) return box;

  return (
    <motion.div
      initial={{ opacity: 0, x: -110 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{
        once: false,
        amount: 0.5 + index * 0.14,
        margin: '0px 0px -100px 0px',
      }}
      transition={{ ...slideSpring, delay: index * 0.22 }}
    >
      {box}
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how" className="relative border-b border-[#1a1a1a] px-6 py-24">
      <span aria-hidden className="absolute top-0 left-4 h-4 w-4 border-t border-l border-[#333]" />
      <span aria-hidden className="absolute top-0 right-4 h-4 w-4 border-t border-r border-[#333]" />

      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#666]">02</span>
          <span className="h-px w-16 bg-[#333]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#666]">How it works</span>
        </div>

        <h2 className="mb-14 font-black text-4xl uppercase tracking-tight text-white sm:text-5xl">
          Three steps.
          <br />
          <span className="text-[#444]">No infrastructure for you to manage.</span>
        </h2>

        <div className="space-y-8">
          {STEPS.map((step, index) => (
            <TerminalStepBox key={step.n} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
