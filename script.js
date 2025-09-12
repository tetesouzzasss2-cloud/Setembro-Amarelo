const mensagens = [
  "Você é mais forte do que imagina 💛",
  "Nunca se esqueça: sua vida importa 🌻",
  "Você não está sozinho, estamos juntos 🌷",
  "Acredite: dias melhores virão 😊",
  "Sempre existe esperança 🙏",
  "Acreditar em dias melhores é o primeiro passo para vivermos mais e melhor 🌸",
  "A saúde mental é tão importante quanto a saúde física 💖",
  ];

document.getElementById("btnMensagem").addEventListener("click", () => {
  const aleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
  document.getElementById("mensagem").innerText = aleatoria;
});
