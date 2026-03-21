import "./Hero.css";

const heroBgUrl = `${import.meta.env.BASE_URL}hero-bg.png`;

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-visual" aria-hidden="true" style={{ backgroundImage: `linear-gradient(180deg, rgba(22, 22, 22, 0.18) 0%, rgba(50, 50, 50, 0.1) 46%, rgba(93, 93, 93, 0.04) 100%), radial-gradient(circle at 16% 22%, rgba(255,255,255,0.1), transparent 28%), url(${heroBgUrl})` }} />
      <div className="content">
        <div className="hero-copy">
          <p className="hero-tagline">
            I build polished web experiences, backend systems, and security-minded projects that feel sharp, modern, and reliable.
          </p>
        </div>
        <div className="buttn">
          <a href="#contact">Contact Me</a>
          <a href="#about">Who I'm</a>
        </div>
      </div>
    </section>
  );
}
