function Contact() {
  return (
    <section
      id="contact"
      className="px-8 md:px-16 lg:px-24 py-32 border-t border-dark-border"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-[12px] text-green-matrix uppercase tracking-widest mb-4">
          Contact
        </p>

        <h2 className="font-syne font-extrabold text-[clamp(2rem,5vw,3.5rem)] text-[#e8e8e2] mb-6">
          Let's work together.
        </h2>

        <p className="font-mono text-[14px] text-[#666] leading-relaxed mb-10">
          Got an idea, project, or collaboration in mind? Let’s build something
          great together.
        </p>

        <a
          href="mailto:adeoluwa.adenola@gmail.com"
          className="font-mono text-[12px] tracking-widest bg-green-matrix text-dark-base px-6 py-3 hover:opacity-80 transition-opacity duration-200 inline-block"
        >
          adeoluwa.adenola@gmail.com
        </a>
      </div>

      <div className="mt-24 pt-8 border-t border-dark-border flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#444]">
          dev.portfolio
        </span>
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#444] flex items-center">
          © {new Date().getFullYear()}
        </span>
      </div>
    </section>
  );
}

export default Contact;
