import './App.css';
import Header from "./assets/components/Header";
import Hero from "./assets/components/Hero";
import Especialidades from "./assets/components/Especialidades";
import Sobre from "./assets/components/Sobre";
import CTA from "./assets/components/CTA";
import Contact from "./assets/components/Contact";
import Footer from "./assets/components/Footer";
function App() {
return (
    <>
      <Header />

      <main>
         <Hero />
          <Especialidades />
            <Sobre />
            <CTA />
         <Contact />
         <Footer />

        <section id="sobre">
          {/* Sobre a Dra. Elisa */}
        </section>

        <section id="atuacao">
          {/* Áreas de atuação */}
        </section>

        <section id="contato">
          {/* Contato e agendamento */}
        </section>
      </main>
    </>
  );
}

export default App;

