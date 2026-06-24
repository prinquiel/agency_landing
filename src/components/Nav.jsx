import MagneticTarget from './MagneticTarget';

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#1a1a1a] bg-[#0a0a0a]/90 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 h-14 flex items-center justify-between">
        <MagneticTarget className="inline-block" strength={0.25} radius={100}>
          <a href="#top" className="font-black text-base tracking-tight text-white">
            your<span className="text-[#3d6df5]">agency</span>
          </a>
        </MagneticTarget>
        <nav className="hidden md:flex items-center gap-8">
          {[
            ['#how', '01 how it works'],
            ['#control', '02 control'],
            ['#process', '03 get started'],
          ].map(([href, label]) => (
            <MagneticTarget key={href} className="inline-block" strength={0.22} radius={80}>
              <a href={href} className="font-mono text-xs text-[#666] hover:text-white transition-colors tracking-widest uppercase">
                {label}
              </a>
            </MagneticTarget>
          ))}
        </nav>
        <MagneticTarget className="inline-block" strength={0.42} radius={120}>
          <a
            href="#process"
            className="text-xs font-bold uppercase tracking-widest border border-white text-white px-5 py-2 hover:bg-white hover:text-black transition-colors"
          >
            Book a call
          </a>
        </MagneticTarget>
      </div>
    </header>
  );
}
