export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0A0E17]/80 backdrop-blur-xl flex justify-between items-center px-8 h-20 max-w-none">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-[#FF0077]" style={{ fontSize: "28px" }}>
          security
        </span>
        <span className="text-2xl font-bold tracking-tighter text-[#FF0077] font-headline">
          ARYAN_RAJPUT
        </span>
      </div>
      <nav className="hidden md:flex gap-12 font-headline tracking-widest text-[11px] uppercase items-center">
        <a className="text-[#FF0077] border-b-2 border-[#FF0077] pb-1 glitch-hover" href="#projects">
          PROJECTS
        </a>
        <a className="text-slate-400 hover:text-white transition-colors glitch-hover" href="#about">
          ABOUT
        </a>
        <a className="text-slate-400 hover:text-white transition-colors glitch-hover" href="#skills">
          SKILLS
        </a>
        <a className="text-slate-400 hover:text-white transition-colors glitch-hover" href="#contact">
          CONTACT
        </a>
      </nav>
      <button className="bg-[#FF0077] text-white px-6 py-2 font-headline font-bold text-xs tracking-widest rounded-xl arcade-btn">
        HIRE ME
      </button>
    </header>
  );
}
