const button = document.getElementById("talk");
const status = document.getElementById("status");

const userText = document.getElementById("userText");
const aiText = document.getElementById("aiText");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    status.textContent = "Seu navegador não suporta reconhecimento de voz.";
    button.disabled = true;
} else {
    const recognition = new SpeechRecognition();

    recognition.lang = "pt-BR";
    recognition.continuous = false;
    recognition.interimResults = false;

    button.addEventListener("click", () => {
        recognition.start();
    });

    recognition.onstart = () => {
        status.textContent = "🎤 Estou ouvindo...";
    };

    recognition.onresult = (event) => {
        const texto = event.results[0][0].transcript;

        userText.textContent = "Você: " + texto;

        responder(texto);
    };

    recognition.onerror = (event) => {
        status.textContent = "Erro no microfone: " + event.error;
    };

    recognition.onend = () => {
        if (status.textContent === "🎤 Estou ouvindo...") {
            status.textContent = "Clique para conversar novamente.";
        }
    };
}

function responder(texto) {
    let resposta = "";

    const mensagem = texto.toLowerCase();

    if (mensagem.includes("oi") || mensagem.includes("olá")) {
        resposta = "Olá! Que bom conversar com você!";
    } else if (mensagem.includes("seu nome")) {
        resposta = "Eu sou sua inteligência artificial pessoal!";
    } else if (mensagem.includes("tudo bem")) {
        resposta = "Estou ótima! E você?";
    } else if (mensagem.includes("horas")) {
        resposta = "Agora são " +
            new Date().toLocaleTimeString("pt-BR");
    } else {
        resposta = "Ainda estou aprendendo, mas logo vou conseguir responder melhor!";
    }

    aiText.textContent = "IA: " + resposta;
    status.textContent = "🤖 Respondendo...";

    const fala = new SpeechSynthesisUtterance(resposta);

    fala.lang = "pt-BR";
    fala.rate = 1;

    fala.onend = () => {
        status.textContent = "Pronta para conversar!";
    };

    fala.onerror = () => {
        status.textContent = "Não consegui reproduzir a voz.";
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(fala);
}