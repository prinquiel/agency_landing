import { FadeSlideIn } from './ScrollReveal';
import MagneticTarget from './MagneticTarget';
import TypewriterTitle from './TypewriterTitle';

function WorkflowWidget() {
  const steps = [
    { label: 'trigger', value: 'New lead from form', done: true },
    { label: 'action', value: 'Qualify with AI', done: true },
    { label: 'action', value: 'Send personalized email', done: true },
    { label: 'approval', value: 'Human reviews response', active: true },
    { label: 'action', value: 'Book discovery call', pending: true },
  ];

  const stats = [
    ['tasks done', '3/5'],
    ['time saved', '~40 min'],
    ['cost', '$0.08'],
  ];

  return (
    <div className="w-full max-w-md">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest">
        <span className="text-[#3d6df5]">01</span>
        <span className="text-[#666]">live workflow</span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#3d6df5]/20 bg-[#06080f] shadow-[0_0_0_1px_rgba(61,109,245,0.06),0_28px_70px_rgba(61,109,245,0.14)]">
        <div className="flex items-center gap-3 border-b border-[#3d6df5]/10 bg-[#0a0f1a] px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="flex-1 font-mono text-[11px] text-[#666]">lead-nurture-v2</span>
          <span className="font-mono text-[10px] text-[#3d6df5]">running</span>
        </div>

        <div className="space-y-4 bg-black p-4 font-mono text-[11px] leading-relaxed">
          <div className="text-[#777]">
            <span className="text-[#3d6df5]">&gt;</span> workflow status --live
          </div>

          <div className="space-y-1.5">
            {steps.map((step) => (
              <div
                key={step.label + step.value}
                className={`grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 rounded-md px-2 py-1.5 ${
                  step.active
                    ? 'border border-[#3d6df5]/35 bg-[#3d6df5]/10'
                    : step.done
                      ? 'text-[#666]'
                      : 'text-[#333]'
                }`}
              >
                <span className={`uppercase tracking-wider ${step.active ? 'text-[#3d6df5]' : ''}`}>
                  {step.label}
                </span>
                <span className={step.active ? 'text-white' : ''}>{step.value}</span>
                <span className={`text-right ${step.active ? 'text-[#3d6df5]' : ''}`}>
                  {step.done && '✓'}
                  {step.active && 'awaiting'}
                  {step.pending && '—'}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-[#3d6df5]/10 pt-3">
            <div className="mb-2 text-[#777]">
              <span className="text-[#3d6df5]">&gt;</span> metrics
            </div>
            <div className="grid grid-cols-3 gap-3">
              {stats.map(([key, value]) => (
                <div key={key}>
                  <p className="text-[9px] uppercase tracking-wider text-[#555]">{key}</p>
                  <p className="mt-1 text-xs text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[#777]">
            <span className="text-[#3d6df5]">&gt;</span>
            <span className="text-[#999]"> live workflow · lead-nurture-v2</span>
            <span className="terminal-inline-cursor ml-0.5 inline-block h-[1em] w-[0.45em] align-[-0.1em] bg-[#3d6df5]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 px-6 border-b border-[#1a1a1a]">
      <span aria-hidden className="absolute top-20 left-4 w-4 h-4 border-t border-l border-[#222]" />
      <span aria-hidden className="absolute top-20 right-4 w-4 h-4 border-t border-r border-[#222]" />
      <span aria-hidden className="absolute bottom-0 left-4 w-4 h-4 border-b border-l border-[#222]" />
      <span aria-hidden className="absolute bottom-0 right-4 w-4 h-4 border-b border-r border-[#222]" />

      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-[11px] text-[#555] uppercase tracking-widest">01</span>
          <span className="h-px w-16 bg-[#2a2a2a]" />
          <span className="font-mono text-[11px] text-[#555] uppercase tracking-widest">AI Automation</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <TypewriterTitle />

            <FadeSlideIn delay={2.1}>
              <p className="mt-8 text-[#666] text-base leading-relaxed max-w-sm">
                We build and run AI automations that give your team their time back — while you approve every move they make.
              </p>
            </FadeSlideIn>

            <FadeSlideIn delay={2.22}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticTarget className="inline-block" strength={0.45} radius={130}>
                  <a
                    href="#process"
                    className="font-bold text-sm uppercase tracking-widest bg-white text-black px-6 py-3 hover:bg-[#3d6df5] hover:text-white transition-colors"
                  >
                    Book a free call →
                  </a>
                </MagneticTarget>
                <MagneticTarget className="inline-block" strength={0.4} radius={120}>
                  <a
                    href="#how"
                    className="font-bold text-sm uppercase tracking-widest border border-[#2a2a2a] text-[#888] px-6 py-3 hover:border-[#444] hover:text-white transition-colors"
                  >
                    How it works
                  </a>
                </MagneticTarget>
              </div>
            </FadeSlideIn>

            <FadeSlideIn delay={2.32}>
              <p className="mt-6 font-mono text-[10px] text-[#3a3a3a] uppercase tracking-widest">
                no code on your end · human approves every action · live in days
              </p>
            </FadeSlideIn>

            <FadeSlideIn delay={2.4}>
              <div className="mt-10 flex gap-10 border-t border-[#1a1a1a] pt-8">
                {[['hours saved', 'per week, avg'], ['faster', 'response times'], ['any niche', 'any business']].map(([val, label]) => (
                  <div key={val}>
                    <p className="font-mono text-[10px] text-[#444] uppercase tracking-wider mb-1">{label}</p>
                    <p className="font-black text-xl text-white">{val}</p>
                  </div>
                ))}
              </div>
            </FadeSlideIn>
          </div>

          <FadeSlideIn delay={0.2} y={64} className="flex justify-center lg:justify-end">
            <WorkflowWidget />
          </FadeSlideIn>
        </div>
      </div>
    </section>
  );
}
