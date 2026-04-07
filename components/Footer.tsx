export default function Footer() {
  return (
    <footer className="bg-[#0A0E17] border-t border-white/5 w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex flex-col items-center md:items-start">
        <span className="text-lg font-black text-white font-headline mb-2">
          ARYAN RAJPUT
        </span>
        <p className="text-slate-500 font-headline uppercase text-[10px] tracking-widest">
          © 2024 ARYAN RAJPUT. SECURING THE VOID.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-8 font-headline uppercase text-[10px] tracking-widest">
        <a className="text-slate-500 hover:text-[#00dbe9] transition-colors" href="#projects">
          PROJECTS
        </a>
        <a className="text-slate-500 hover:text-[#00dbe9] transition-colors" href="#about">
          ABOUT
        </a>
        <a className="text-slate-500 hover:text-[#00dbe9] transition-colors" href="#contact">
          LINKEDIN
        </a>
        <a className="text-slate-500 hover:text-[#00dbe9] transition-colors" href="#contact">
          GITHUB
        </a>
      </div>
      <div className="flex gap-4">
        <div className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-slate-500 hover:text-white hover:border-white transition-all cursor-pointer">
          <span className="material-symbols-outlined text-sm">shield</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-slate-500 hover:text-white hover:border-white transition-all cursor-pointer">
          <span className="material-symbols-outlined text-sm">terminal</span>
        </div>
      </div>
    </footer>
  );
}
