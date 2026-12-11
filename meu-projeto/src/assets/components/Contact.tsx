
import "./Contact.css";

import localizacao from "../img/localizacao.png";
import whatsapp from "../img/whatsapp.png";
import relogio from "../img/relogio.png";

function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="contact-container">

        {/* LOCALIZAÇÃO */}
        <div className="contact-item">
          <img src={localizacao} alt="Localização" />

          <div className="contact-info">
            <h3>Endereços</h3>
            <p>
             Policlínica Wilson Aita Rua José Bonifácio, nº 2355
              <br />
              Sala 802 – Santa Maria/RS
            </p>
          </div>
        </div>

        <div className="contact-divider"></div>

        {/* WHATSAPP */}
        <div className="contact-item">
          <img src={whatsapp} alt="WhatsApp" />

          <div className="contact-info">

            <a
              href="https://wa.me/55DDDNUMERO"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              Tirar Dúvidas
            </a>
          </div>
        </div>

        <div className="contact-divider"></div>

        {/* HORÁRIO */}
        <div className="contact-item">
          <img src={relogio} alt="Horários de atendimento" />

          <div className="contact-info">
            <h3>Horário de Atendimento</h3>
            <p>
              Segunda a Sexta
              <br />
              Conforme agenda
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
