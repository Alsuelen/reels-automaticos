"use client";

import { useMemo, useState } from "react";

const musicOptions = [
  "Leve e profissional",
  "Animada e comercial",
  "Educativa e calma",
];

export default function Home() {
  const [companyName, setCompanyName] = useState("Clinica Sorriso Claro");
  const [niche, setNiche] = useState("Dentista");
  const [city, setCity] = useState("Sao Paulo");
  const [whatsapp, setWhatsapp] = useState("(11) 99999-9999");
  const [tone, setTone] = useState("Profissional e acolhedor");
  const [music, setMusic] = useState(musicOptions[0]);
  const [volume, setVolume] = useState(12);

  const content = useMemo(() => {
    const isDentist = niche.toLowerCase().includes("dent");

    if (isDentist) {
      return {
        title: "Clareamento dental seguro",
        scene:
          "Consultorio odontologico limpo, profissional olhando para a camera, close no sorriso e textos curtos na tela.",
        script: `Voce sabia que o clareamento dental precisa de avaliacao profissional antes de comecar? Aqui na ${companyName}, analisamos seu caso com cuidado para indicar o tratamento mais seguro para o seu sorriso.`,
        cta: `Chame no WhatsApp ${whatsapp} e agende sua avaliacao.`,
        caption: `Quer saber se clareamento dental e indicado para voce? Fale com a ${companyName}, em ${city}, e agende uma avaliacao.`,
      };
    }

    return {
      title: `Conteudo para ${niche}`,
      scene: `Ambiente profissional ligado ao nicho ${niche}, com o cliente falando para a camera e textos de apoio na tela.`,
      script: `Se voce procura um atendimento mais pratico e confiavel em ${niche}, a ${companyName} pode te ajudar. Nosso foco e entender sua necessidade e indicar o melhor proximo passo.`,
      cta: `Chame no WhatsApp ${whatsapp} e fale com nossa equipe.`,
      caption: `${companyName} em ${city}: atendimento profissional para quem busca ${niche}. Fale conosco pelo WhatsApp.`,
    };
  }, [city, companyName, niche, whatsapp]);

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandMark">R</div>
          <div>
            <strong>Reels Automaticos</strong>
            <span>SaaS de conteudo</span>
          </div>
        </div>

        <nav className="nav">
          <a href="#dashboard">Dashboard</a>
          <a href="#cliente">Cliente</a>
          <a href="#instagram">Instagram</a>
          <a href="#musica">Musica</a>
          <a href="#gerador">Gerador</a>
        </nav>
      </aside>

      <section className="app">
        <header className="topbar">
          <div>
            <p className="eyebrow">MVP com Supabase</p>
            <h1>Crie reels automaticos para clientes locais</h1>
          </div>
          <div className="topActions">
            <a className="secondaryButton" href="/login">
              Entrar
            </a>
            <a className="secondaryButton" href="/clientes">
              Clientes
            </a>
            <a className="primaryButton" href="/api/auth/instagram/start">
              Conectar Instagram
            </a>
          </div>
        </header>

        <section className="grid" id="dashboard">
          <article className="panel statusPanel">
            <div>
              <p className="eyebrow">Cliente atual</p>
              <h2>{companyName}</h2>
            </div>
            <div className="statusList">
              <span className="status done">Perfil criado</span>
              <span className="status warning">Instagram pendente</span>
              <span className="status idle">Aguardando video</span>
            </div>
          </article>

          <article className="panel metric">
            <span>Reels este mes</span>
            <strong>0</strong>
          </article>

          <article className="panel metric">
            <span>Posts agendados</span>
            <strong>0</strong>
          </article>
        </section>

        <section className="workspace">
          <form className="panel formPanel" id="cliente">
            <div className="sectionHeading">
              <p className="eyebrow">Perfil do cliente</p>
              <h2>Dados usados pela IA</h2>
            </div>

            <label>
              Nome da empresa
              <input value={companyName} onChange={(event) => setCompanyName(event.target.value)} />
            </label>

            <label>
              Nicho
              <input value={niche} onChange={(event) => setNiche(event.target.value)} />
            </label>

            <label>
              Cidade
              <input value={city} onChange={(event) => setCity(event.target.value)} />
            </label>

            <label>
              WhatsApp para CTA
              <input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} />
            </label>

            <label>
              Tom de comunicacao
              <select value={tone} onChange={(event) => setTone(event.target.value)}>
                <option>Profissional e acolhedor</option>
                <option>Direto e comercial</option>
                <option>Educativo</option>
                <option>Descontraido</option>
              </select>
            </label>
          </form>

          <section className="panel" id="instagram">
            <div className="sectionHeading">
              <p className="eyebrow">Rede social</p>
              <h2>Instagram</h2>
            </div>

            <div className="connectBox">
              <div>
                <strong>OAuth da Meta configurado</strong>
                <p>
                  O botao abre a tela oficial da Meta. Depois criaremos o salvamento
                  seguro dos tokens no Supabase.
                </p>
              </div>
              <a className="secondaryButton" href="/api/auth/instagram/start">
                Conectar
              </a>
            </div>
          </section>

          <section className="panel" id="musica">
            <div className="sectionHeading">
              <p className="eyebrow">Biblioteca livre</p>
              <h2>Musica de fundo</h2>
            </div>

            <div className="musicLibrary">
              {musicOptions.map((option) => (
                <label className={`musicOption ${music === option ? "selected" : ""}`} key={option}>
                  <input
                    checked={music === option}
                    name="music"
                    onChange={() => setMusic(option)}
                    type="radio"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>

            <label className="volumeControl">
              Volume da musica: {volume}%
              <input
                max="30"
                min="0"
                onChange={(event) => setVolume(Number(event.target.value))}
                type="range"
                value={volume}
              />
            </label>
          </section>

          <section className="panel outputPanel" id="gerador">
            <div className="sectionHeading">
              <p className="eyebrow">Reel gerado</p>
              <h2>Roteiro, CTA e legenda</h2>
            </div>

            <OutputBlock label="Cenario" value={content.scene} />
            <OutputBlock label="Fala do cliente" value={`${content.script} Tom: ${tone}.`} />
            <OutputBlock label="CTA" value={content.cta} />
            <OutputBlock label="Legenda" value={content.caption} />
            <OutputBlock label="Musica de fundo" value={`${music} em volume ${volume}%.`} />
          </section>

          <section className="panel publishPanel">
            <div className="sectionHeading">
              <p className="eyebrow">Previa</p>
              <h2>Reel vertical</h2>
            </div>

            <div className="phoneFrame">
              <div className="videoCard">
                <span>9:16</span>
                <strong>{content.title}</strong>
                <p>{content.cta}</p>
                <small>Musica: {music}</small>
              </div>
            </div>
          </section>
        </section>
      </section>
    </main>
  );
}

function OutputBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="outputBlock">
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
}
