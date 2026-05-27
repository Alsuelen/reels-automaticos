const companyName = document.querySelector("#companyName");
const niche = document.querySelector("#niche");
const city = document.querySelector("#city");
const whatsapp = document.querySelector("#whatsapp");
const tone = document.querySelector("#tone");
const generateBtn = document.querySelector("#generateBtn");
const connectInstagramBtn = document.querySelector("#connectInstagramBtn");
const musicVolume = document.querySelector("#musicVolume");
const musicVolumeLabel = document.querySelector("#musicVolumeLabel");

const clientNamePreview = document.querySelector("#clientNamePreview");
const instagramStatus = document.querySelector("#instagramStatus");
const sceneOutput = document.querySelector("#sceneOutput");
const scriptOutput = document.querySelector("#scriptOutput");
const ctaOutput = document.querySelector("#ctaOutput");
const captionOutput = document.querySelector("#captionOutput");
const musicOutput = document.querySelector("#musicOutput");
const videoTitle = document.querySelector("#videoTitle");
const videoSubtitle = document.querySelector("#videoSubtitle");
const videoMusic = document.querySelector("#videoMusic");

function getSelectedMusic() {
  return document.querySelector('input[name="music"]:checked').value;
}

function getContentIdea(profile) {
  const lowerNiche = profile.niche.toLowerCase();

  if (lowerNiche.includes("dent")) {
    return {
      topic: "Clareamento dental seguro",
      scene: "Consultório odontológico limpo, profissional olhando para a câmera, close no sorriso e textos curtos na tela.",
      script: `Você sabia que o clareamento dental precisa de avaliação profissional antes de começar? Aqui na ${profile.company}, analisamos seu caso com cuidado para indicar o tratamento mais seguro para o seu sorriso.`,
      cta: `Chame no WhatsApp ${profile.whatsapp} e agende sua avaliação.`,
      caption: `Quer saber se clareamento dental é indicado para você? Fale com a ${profile.company}, em ${profile.city}, e agende uma avaliação.`,
    };
  }

  return {
    topic: `Conteúdo para ${profile.niche}`,
    scene: `Ambiente profissional ligado ao nicho ${profile.niche}, com o cliente falando para a câmera e textos de apoio na tela.`,
    script: `Se você procura um atendimento mais prático e confiável em ${profile.niche}, a ${profile.company} pode te ajudar. Nosso foco é entender sua necessidade e indicar o melhor próximo passo.`,
    cta: `Chame no WhatsApp ${profile.whatsapp} e fale com nossa equipe.`,
    caption: `${profile.company} em ${profile.city}: atendimento profissional para quem busca ${profile.niche}. Fale conosco pelo WhatsApp.`,
  };
}

function generateContent() {
  const profile = {
    company: companyName.value.trim() || "Cliente",
    niche: niche.value.trim() || "negócio local",
    city: city.value.trim() || "sua cidade",
    whatsapp: whatsapp.value.trim() || "informado no perfil",
    tone: tone.value,
    music: getSelectedMusic(),
    musicVolume: musicVolume.value,
  };

  const idea = getContentIdea(profile);

  clientNamePreview.textContent = profile.company;
  sceneOutput.textContent = idea.scene;
  scriptOutput.textContent = `${idea.script} Tom: ${profile.tone}.`;
  ctaOutput.textContent = idea.cta;
  captionOutput.textContent = idea.caption;
  musicOutput.textContent = `${profile.music} em volume ${profile.musicVolume}%.`;
  videoTitle.textContent = idea.topic;
  videoSubtitle.textContent = "Agende sua avaliação";
  videoMusic.textContent = `Música: ${profile.music}`;
  musicVolumeLabel.textContent = `${profile.musicVolume}%`;
}

connectInstagramBtn.addEventListener("click", () => {
  instagramStatus.textContent = "Instagram em modo de configuração";
  instagramStatus.className = "status done";
  alert("Na versão real, este botão abre a tela oficial da Meta para o cliente autorizar o Instagram.");
});

generateBtn.addEventListener("click", generateContent);

[companyName, niche, city, whatsapp, tone].forEach((field) => {
  field.addEventListener("input", generateContent);
});

document.querySelectorAll('input[name="music"]').forEach((field) => {
  field.addEventListener("change", () => {
    document.querySelectorAll(".music-option").forEach((option) => {
      option.classList.toggle("selected", option.contains(field) && field.checked);
    });

    generateContent();
  });
});

musicVolume.addEventListener("input", generateContent);
