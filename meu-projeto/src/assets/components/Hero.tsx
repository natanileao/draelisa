import "./Hero.css";
import calendario from "../img/calendario_branco.png";

function Hero() {

return (
  <section className="hero" id="home">

    <div className="hero-container">

      <div className="hero-content">

        <span className="hero-subtitle">
          SAÚDE DA MULHER
        </span>

        <h1>
          Cuidado completo
          <br />
          e humanizado
          <br />
          em todas as fases
          <br />
          da sua vida
        </h1>

        <div className="hero-divider"></div>

        <p className="hero-description">
          Ginecologia e Mastologia com
          <br className="desktop-break" />
          escuta, acolhimento e segurança.
        </p>

        <a
          href="#contato"
          className="hero-button"
          aria-label="Agendar consulta com a Dra. Elisa Castagna"
        >
          <img src={calendario} alt="" />
          <span>Agendar Consulta</span>
        </a>

      </div>

    </div>

    <div className="hero-decoration"></div>

  </section>
);
}

export default Hero;
