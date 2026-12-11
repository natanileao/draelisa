
import "./Sobre.css";

import dra from "../img/dra.png";

function Sobre() {
  return (
    <section className="sobre" id="sobre">

      {/* ÍCONE DECORATIVO LATERAL */}
      <img
        src="/logogine_cor.svg"
        alt=""
        className="sobre-decoration"
        aria-hidden="true"
      />

      <div className="sobre-container">

        {/* FOTOGRAFIA DA DRA. ELISA */}
        <div className="sobre-image">
          <img
            src={dra}
            alt="Dra. Elisa Castagna em seu consultório"
          />
        </div>

        {/* CONTEÚDO */}
        <div className="sobre-content">

          <h2>
            Sobre a Dra. Elisa
          </h2>

          <div className="sobre-divider"></div>

          <p>
            Médica Ginecologista e Mastologista, dedicada
            à saúde da mulher com um olhar atento,
            preventivo e integral.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Sobre;
