function Navbar() {
  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 border-b border-dark-border backdrop-blur-sm bg-dark-base/95">
      <span className="font-mono text-[13px] text-green-matrix tracking-wider flex items-center gap-1">
        dev.portfolio
        <span
          className="inline-block w-2 h-2 rounded-full bg-green-matrix
         animate-pulse"
        />
      </span>

      <ul className="flex gap-8 list-none">
        <li>
          <a
            href="#work"
            className="font-mono text-[12px] text-[#888] uppercase tracking-widest hover:text-[#e8e8e2] transition-colors duration-200"
          >
            Work
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="font-mono text-[12px] text-[#888] uppercase tracking-widest hover:text-[#e8e8e2] transition-colors duration-200"
          >
            Contact
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="font-mono text-[12px] text-green-matrix
             uppercase tracking-widest hover:opacity-75 transition-opacity duration-200"
          >
            Hire me
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
