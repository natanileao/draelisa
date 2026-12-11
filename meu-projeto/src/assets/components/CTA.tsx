
import calendario from "../img/calendario_branco.png";
import "./CTA.css";

function CTA() {
  return (
    <section className="cta" id="agendamento">

      <div className="cta-container">

        {/* CHAMADA PRINCIPAL */}
        <div className="cta-title">
          <h2>Agende sua consulta</h2>
        </div>

        {/* DIVISÓRIA */}
        <div className="cta-divider"></div>

        {/* DESCRIÇÃO */}
        <div className="cta-description">
          <p>
            Tenha um atendimento seguro,
            <br />
            acolhedor e personalizado.
          </p>
        </div>

        {/* BOTÃO */}
        <a
          href="#contato"
          className="cta-button"
          aria-label="Agendar consulta"
        >
          <img src={calendario} alt="" />
          <span>Agendar Agora</span>
        </a>

      </div>

    </section>
  );
}

export default CTA;
