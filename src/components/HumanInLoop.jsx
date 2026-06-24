import { StaggerReveal, StaggerItem } from './ScrollReveal';

const CONTROLS = [
  { label: 'Review', desc: 'See every action before it runs' },
  { label: 'Approve', desc: 'Give the green light on strategy' },
  { label: 'Pause', desc: 'Stop any agent instantly' },
  { label: 'Override', desc: 'Change direction at any time' },
  { label: 'Reassign', desc: 'Shift tasks between workflows' },
  { label: 'Terminate', desc: 'Full kill switch, always available' },
];

export default function HumanInLoop() {
  return (
    <section id="control" className="py-24 px-6 border-b border-[#1a1a1a] relative">
      <span aria-hidden className="absolute top-0 left-4 w-4 h-4 border-t border-l border-[#222]" />
      <span aria-hidden className="absolute top-0 right-4 w-4 h-4 border-t border-r border-[#222]" />

      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4 mb-14">
          <span className="font-mono text-[11px] text-[#555] uppercase tracking-widest">03</span>
          <span className="h-px w-16 bg-[#2a2a2a]" />
          <span className="font-mono text-[11px] text-[#555] uppercase tracking-widest">Human-in-the-loop</span>
          <span className="h-px flex-1 bg-[#1a1a1a] hidden sm:block" />
          <span className="font-mono text-[11px] text-[#2a2a2a] uppercase tracking-widest hidden sm:block">you're always in control</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-black text-4xl sm:text-5xl uppercase tracking-tight text-white leading-[0.95]">
              Automation that<br />
              <span className="text-[#3d6df5]">asks before</span><br />
              it acts.
            </h2>
            <p className="mt-6 text-[#666] leading-relaxed max-w-sm">
              Every agent we deploy works with your team, not around them. You set the limits, approve the strategy, and can step in at any moment.
            </p>
            <p className="mt-4 text-[#555] leading-relaxed max-w-sm">
              Autonomy is a privilege you grant — not a default we switch on.
            </p>
          </div>

          <StaggerReveal className="grid grid-cols-2 gap-px bg-[#1a1a1a]" stagger={0.08}>
            {CONTROLS.map((c) => (
              <StaggerItem key={c.label} y={36}>
                <div className="bg-[#0a0a0a] p-6 hover:bg-[#111] transition-colors group h-full">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-px w-3 bg-[#3d6df5]" />
                    <span className="font-bold text-sm uppercase tracking-wider text-white">{c.label}</span>
                  </div>
                  <p className="text-[#555] text-xs leading-relaxed">{c.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
