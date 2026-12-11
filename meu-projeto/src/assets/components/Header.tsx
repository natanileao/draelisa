
import { useState } from "react";
import "./Header.css";

import logo from "../img/Logocompleta.png";
import agendaIcon from "../img/calendario_branco.png";


function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="header">
      <div className="header-container">

        {/* LOGO */}
        <a href="#home" className="header-logo" onClick={fecharMenu}>
          <img src={logo} alt="Dra. Elisa Castagna - Ginecologista e Mastologista" />
        </a>

        {/* MENU */}
        <button
          className="menu-toggle"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header-nav ${menuAberto ? "ativo" : ""}`}>
         <a href="#especialidades" onClick={fecharMenu}>
  Áreas de Atuação
</a>
           <a href="#sobre" onClick={fecharMenu}>Sobre</a>
          <a href="#contato" onClick={fecharMenu}>Contato</a>
        </nav>

        {/* BOTÃO AGENDAMENTO */}
        <a href="#contato" className="header-agendar">
          <img src={agendaIcon} alt="" />
          <span>Agendar Consulta</span>
        </a>

      </div>
    </header>
  );
}

export default Header;
