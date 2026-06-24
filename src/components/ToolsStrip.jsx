const TOOL_ROWS = [
  [
    { name: 'Slack', color: '#e01e5a' },
    { name: 'Gmail', color: '#ea4335' },
    { name: 'HubSpot', color: '#ff7a59' },
    { name: 'Notion', color: '#ffffff' },
    { name: 'Stripe', color: '#635bff' },
    { name: 'Salesforce', color: '#00a1e0' },
    { name: 'WhatsApp', color: '#25d366' },
  ],
  [
    { name: 'Calendly', color: '#006bff' },
    { name: 'Airtable', color: '#fcb400' },
    { name: 'QuickBooks', color: '#2ca01c' },
    { name: 'Zendesk', color: '#30aabc' },
    { name: 'Google Sheets', color: '#34a853' },
    { name: 'Shopify', color: '#96bf48' },
    { name: 'Zapier', color: '#ff4a00' },
  ],
  [
    { name: 'Typeform', color: '#944dff' },
    { name: 'Monday.com', color: '#ff3d57' },
    { name: 'OpenAI', color: '#10a37f' },
    { name: 'MongoDB', color: '#00ed64' },
    { name: 'GitHub', color: '#f0f6fc' },
    { name: 'Notion', color: '#ffffff' },
    { name: 'Slack', color: '#e01e5a' },
  ],
];

function ToolBadge({ name, color }) {
  return (
    <span
      className="tool-glass-badge group inline-flex items-center gap-2.5 px-3.5 py-2 shrink-0"
      style={{
        '--tool-accent': color,
        borderColor: `${color}33`,
        boxShadow: `inset 0 1px 0 ${color}22, 0 0 20px ${color}08`,
      }}
    >
      <span
        className="flex h-5 w-5 items-center justify-center rounded-md text-[9px] font-semibold uppercase tracking-tight"
        style={{
          background: `linear-gradient(135deg, ${color}44 0%, ${color}18 100%)`,
          color,
          boxShadow: `inset 0 0 0 1px ${color}55`,
        }}
        aria-hidden="true"
      >
        {name.slice(0, 1)}
      </span>
      <span className="text-[12px] font-medium tracking-wide text-white/90 whitespace-nowrap group-hover:text-white transition-colors">
        {name}
      </span>
    </span>
  );
}

function MarqueeSet({ tools, setKey }) {
  const repeated = [...tools, ...tools, ...tools];

  return (
    <div className="marquee-set flex shrink-0 items-center gap-3 pr-3" aria-hidden={setKey === 'b' ? true : undefined}>
      {repeated.map((tool, i) => (
        <ToolBadge key={`${setKey}-${tool.name}-${i}`} {...tool} />
      ))}
    </div>
  );
}

function ToolRow({ tools, reverse = false, duration = 32 }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`marquee-track flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <MarqueeSet tools={tools} setKey="a" />
        <MarqueeSet tools={tools} setKey="b" />
      </div>
    </div>
  );
}

export default function ToolsStrip() {
  return (
    <section className="border-b border-[#1a1a1a] bg-[#0a0a0a] py-14 overflow-hidden">
      <div className="space-y-3 mb-10">
        <ToolRow tools={TOOL_ROWS[0]} duration={48} />
        <ToolRow tools={TOOL_ROWS[1]} reverse duration={40} />
        <ToolRow tools={TOOL_ROWS[2]} duration={52} />
      </div>

      <div className="text-center px-6">
        <p className="text-sm text-[#666] mb-3">
          Integrates with the platforms your team already runs on.
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Connect with the tools you already use
        </h2>
      </div>
    </section>
  );
}
