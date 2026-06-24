export default function Footer() {
  return (
    <footer className="py-8 px-6">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-black text-sm tracking-tight text-white">
          your<span className="text-[#3d6df5]">agency</span>
        </span>
        <p className="font-mono text-[10px] text-[#444] uppercase tracking-widest">
          © {new Date().getFullYear()} — built for businesses, not departments.
        </p>
      </div>
    </footer>
  );
}
