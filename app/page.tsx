import Image from "next/image";
import { Header } from "@/components/Header";
import { ContactForm } from "@/components/ContactForm";
import { ServiceLink } from "@/components/ServiceLink";
import { SECTORS, SERVICES, SITE, STEPS } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Saltar para conteúdo</a>
      <div className="top"><div className="wrap"><span>Luanda, Angola</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></div>
      <Header />
      <main id="main">
        <div className="hero" id="inicio">
          <Image className="hero-bg" src="/hero.webp" alt="" fill priority sizes="100vw" />
          <div className="wrap">
            <div className="hero-content">
              <h1>Licenciamento e consultoria para quem opera <span>em energia e aviação.</span></h1>
              <p>Consultoria especializada, licenciamento e apoio contratual para empresas e investidores nos sectores de energia, petróleo e aviação, em Angola.</p>
              <div className="actions">
                <a className="btn" href="#servicos">Ver serviços</a>
                <a className="btn outline" href="#contactos">Solicitar proposta</a>
                <a className="btn outline" href={SITE.whatsapp} rel="noopener" target="_blank">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>

        <section id="sobre">
          <div className="wrap split">
            <div>
              <h2>Conhecimento local. Visão estratégica.</h2>
              <p className="lead">Somos uma empresa angolana vocacionada para a consultoria, assessoria e acompanhamento de processos nos sectores petrolífero, energético e aeronáutico.</p>
            </div>
            <div>
              <p>Apoiamos organizações na estruturação de operações, organização documental, compreensão de requisitos e avaliação de oportunidades de negócio. Combinamos proximidade, análise estratégica e acompanhamento contínuo.</p>
              <p className="quote">Compromisso, rigor e orientação para resultados.</p>
              <div className="details">
                <details><summary>Missão</summary><p>Prestar serviços especializados que contribuam para actividades mais organizadas, eficientes, seguras do ponto de vista contratual e conformes.</p></details>
                <details><summary>Visão</summary><p>Ser uma referência nacional em consultoria, licenciamento, apoio contratual e desenvolvimento de negócios.</p></details>
                <details><summary>Valores</summary><p>Integridade, profissionalismo, confidencialidade, transparência, responsabilidade, excelência e foco no cliente.</p></details>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="paper">
          <div className="wrap">
            <div className="section-head">
              <h2>Especialização para cada desafio.</h2>
              <p>Serviços integrados para necessidades regulatórias, contratuais e empresariais.</p>
            </div>
            <ul className="cards">
              {SERVICES.map((s) => (
                <li key={s.id} className="service">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ServiceLink title={s.title}>{s.cta}</ServiceLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="dark" id="sectores">
          <div className="wrap split">
            <div>
              <h2>Um parceiro para sectores estratégicos.</h2>
              <p>Conhecimento do contexto angolano, confidencialidade e foco na prevenção de riscos. Valorizamos relações comerciais de longo prazo e parcerias responsáveis.</p>
              <a href="#contactos" className="btn">Trabalhe connosco</a>
            </div>
            <ul className="sectors">{SECTORS.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </section>

        <section id="metodologia">
          <div className="wrap">
            <div className="section-head">
              <h2>Do diagnóstico à conclusão.</h2>
              <p>Um processo claro, organizado e orientado para resultados.</p>
            </div>
            <ol className="steps">
              {STEPS.map(([t, d]) => <li key={t} className="step"><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="contactos" className="paper">
          <div className="wrap contact-grid">
            <div className="contact-info">
              <h2>Comece o seu próximo projecto.</h2>
              <p>Estamos disponíveis para conhecer as necessidades da sua empresa.</p>
              <h3>Telefone e WhatsApp</h3>
              <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>
              <a href={SITE.whatsapp} rel="noopener" target="_blank">Conversar no WhatsApp</a>
              <h3>E-mail</h3>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <h3>Endereço</h3>
              <p>{SITE.address}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`} rel="noopener" target="_blank">Ver no Google Maps</a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="foot">
        <div className="wrap"><span>© {new Date().getFullYear()} ANGOPETRO TRADE &amp; ENERGY.</span><span>Integridade, confidencialidade e profissionalismo.</span><a href="#inicio">Voltar ao topo</a></div>
      </footer>
    </>
  );
}
