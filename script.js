function enviarMensagem() {
  const texto = document.getElementById("texto");
  const mensagens = document.getElementById("mensagens");

  if (texto.value.trim() === "") {
    alert("Digite uma mensagem pra Geovana antes de enviar! 🐹💬");
    return;
  }

  const div = document.createElement("div");
  div.classList.add("mensagem-item");
  div.textContent = texto.value;

  mensagens.appendChild(div);
  texto.value = "";

  // animação de confete
  confete();
}

function confete() {
  const cores = ["#F2C94C", "#6FCF97", "#56CCF2", "#EB5757"];
  for (let i = 0; i < 15; i++) {
    const conf = document.createElement("div");
    conf.style.position = "fixed";
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.top = "-10px";
    conf.style.width = "10px";
    conf.style.height = "10px";
    conf.style.borderRadius = "50%";
    conf.style.background = cores[Math.floor(Math.random() * cores.length)];
    conf.style.opacity = 0.8;
    conf.style.transition = "transform 3s linear, opacity 3s";
    document.body.appendChild(conf);

    setTimeout(() => {
      conf.style.transform = `translateY(${window.innerHeight}px) rotate(720deg)`;
      conf.style.opacity = 0;
    }, 50);

    setTimeout(() => conf.remove(), 3000);
  }
}
