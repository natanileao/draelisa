
import { useState } from "react";
import "./Especialidades.css";

import ginecologia from "../img/ginecologia.png";
import mama from "../img/mama.png";
import gravidez from "../img/ barriga-grávida.png";
import coracao from "../img/Coração .png";
import mais from "../img/mais.png";

function Especialidades() {
  const [aberta, setAberta] = useState<number | null>(null);

  const especialidades = [
    {
      imagem: ginecologia,
      titulo: "Ginecologia Preventiva",
      descricao:
        "Cuidados essenciais para prevenir doenças, acompanhar a saúde íntima e promover o bem-estar feminino em todas as fases da vida.",
      alt: "Ícone de ginecologia",
    },
    {
      imagem: mama,
      titulo: "Saúde das Mamas",
      descricao:
        "Acompanhamento especializado, exames preventivos e orientações para cuidar da saúde das mamas com atenção e segurança.",
      alt: "Ícone de saúde das mamas",
    },
    {
      imagem: gravidez,
      titulo: "Planejamento Familiar",
      descricao:
        "Orientação individualizada sobre métodos contraceptivos, fertilidade e planejamento de uma gestação consciente e segura.",
      alt: "Ícone de planejamento familiar",
    },
    {
      imagem: coracao,
      titulo: "Acompanhamento em todas as fases",
      descricao:
        "Cuidado integral e personalizado para acompanhar as transformações e necessidades da mulher em cada etapa da vida.",
      alt: "Ícone de coração",
    },
  ];

  return (
    <section className="especialidades" id="especialidades">
      <div className="especialidades-container">

        {especialidades.map((item, index) => (
          <div className="especialidade-item" key={index}>

            <img
              src={item.imagem}
              alt={item.alt}
              className="especialidade-icon"
            />

            <h3>{item.titulo}</h3>

            <div className={`especialidade-conteudo ${
              aberta === index ? "aberta" : ""
            }`}>
              <p>{item.descricao}</p>
            </div>

            <button
              type="button"
              className="especialidade-saiba-mais"
              aria-expanded={aberta === index}
              onClick={() =>
                setAberta(aberta === index ? null : index)
              }
            >
              {aberta === index ? "Saiba menos" : "Saiba mais"}

              <img
                src={mais}
                alt=""
                className={aberta === index ? "icone-aberto" : ""}
              />
            </button>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Especialidades;
