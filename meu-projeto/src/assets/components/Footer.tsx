
import "./Footer.css";

import logo from "../img/Logocompleta.png";
import instagram from "../img/instagram.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LOGO */}
        <a href="#home" className="footer-logo">
          <img src={logo} alt="Dra. Elisa Castagna" />
        </a>

        {/* MENU */}
        <nav className="footer-nav">
          <a href="#home">Home</a>
          <a href="#sobre">Sobre</a>
          <a href="#atuacao">Áreas de Atuação</a>
        </nav>

        {/* INSTAGRAM */}
        <a
          href="https://www.instagram.com/dra.elisacastagna/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-instagram"
        >
          <img src={instagram} alt="" />
          <span>@dra.elisacastagna</span>
        </a>

      </div>
    </footer>
  );
}

export default Footer;
