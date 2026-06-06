function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-0 px-8 md:px-16 lg:px-24">
      <div className="max-w-4xl">
        {/* <p className="font-mono text-[12px] text-green-matrix uppercase tracking-widest mb-6">
          Available for freelance & contract
        </p> */}
        <h1 className="font-syne font-extrabold text-[clamp(3rem,10vw,5rem)] leading-none tracking-tight text-[#e8e8e2] mb-6 max-w-2xl">
          Frontend
          <br />
          <span className="text-green-matrix">Developer.</span>
        </h1>
        <p className="font-mono text-[14px] text-[#888] max-w-md leading-relaxed mb-10">
          I build fast, clean React interfaces.
        </p>
        <div
          className="w-fit flex items-center gap-6 font-mono text-[12px] uppercase tracking-widest bg-green-matrix text-dark-base px-6 py-3 hover:opacity-80 transition-opacity duration-200"
          href="#work"
        >
          See my work
          <a
            href="#contact"
            className="font-mono text-[12px] uppercase tracking-widest text-[#888] hover:text-[#e8e8e2] transition-colors duration-200"
          >
            Get in touch →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
