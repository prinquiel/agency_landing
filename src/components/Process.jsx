import MagneticTarget from './MagneticTarget';

function ContactTerminalForm() {
  return (
    <div className="terminal-form-wrap w-full max-w-lg lg:ml-auto">
      <div className="terminal-form-box">
        <div className="terminal-form-titlebar">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="flex-1 font-mono text-[10px] text-[#666]">discovery-call.form</span>
          <span className="font-mono text-[10px] text-[#3d6df5]">input</span>
        </div>

        <div className="terminal-form-body">
          <p className="mb-4 font-mono text-[11px] text-[#777]">
            <span className="text-[#3d6df5]">&gt;</span> submit --discovery-call
          </p>

          <form
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-wider text-[#666]">
                  First name
                </span>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Jane"
                  className="terminal-form-field"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-wider text-[#666]">
                  Last name
                </span>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Smith"
                  className="terminal-form-field"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-wider text-[#666]">
                Email
              </span>
              <input
                type="email"
                name="email"
                placeholder="jane@company.com"
                className="terminal-form-field"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-wider text-[#666]">
                Query
              </span>
              <textarea
                name="query"
                rows={4}
                placeholder="Tell us about your workflow..."
                className="terminal-form-field resize-none"
              />
            </label>

            <MagneticTarget className="block w-full" strength={0.35} radius={120}>
              <button type="submit" className="terminal-form-submit w-full">
                Submit →
              </button>
            </MagneticTarget>
          </form>

          <p className="mt-4 font-mono text-[9px] uppercase tracking-widest text-[#444]">
            no commitment · no code on your end · you&apos;re always in control
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="relative border-b border-[#1a1a1a] px-6 py-24">
      <span aria-hidden className="absolute top-0 left-4 h-4 w-4 border-t border-l border-[#333]" />
      <span aria-hidden className="absolute top-0 right-4 h-4 w-4 border-t border-r border-[#333]" />
      <span aria-hidden className="absolute bottom-0 left-4 h-4 w-4 border-b border-l border-[#333]" />
      <span aria-hidden className="absolute bottom-0 right-4 h-4 w-4 border-b border-r border-[#333]" />

      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#666]">05</span>
          <span className="h-px w-16 bg-[#333]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#666]">Get started</span>
        </div>

        <div className="grid items-start gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-black text-4xl uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              Let your team focus
              <br />
              on work only
              <br />
              <span className="text-[#3d6df5]">humans can do.</span>
            </h2>

            <div className="mt-10 grid grid-cols-2 gap-px bg-[#1a1a1a]">
              <div className="bg-[#0a0a0a] p-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#3d6df5]">Step 01</span>
                <p className="mt-3 mb-1 text-sm font-bold text-white">Free discovery call</p>
                <p className="text-xs leading-relaxed text-body-muted">
                  We look at your workflows. No commitment, no pitch deck.
                </p>
              </div>
              <div className="bg-[#0a0a0a] p-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#3d6df5]">Step 02</span>
                <p className="mt-3 mb-1 text-sm font-bold text-white">Your automation plan</p>
                <p className="text-xs leading-relaxed text-body-muted">
                  What we&apos;d build, what it costs, what it saves you.
                </p>
              </div>
            </div>
          </div>

          <ContactTerminalForm />
        </div>
      </div>
    </section>
  );
}
