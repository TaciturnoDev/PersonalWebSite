document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const status = document.getElementById("formStatus");

  const data = new FormData(form);

  status.textContent = "Enviando...";
  status.style.color = "#aaa";

  try {
    const res = await fetch("enviar_email.php", {
      method: "POST",
      body: data
    });

    const result = await res.text();

    if (result === "OK") {
      status.textContent = "Mensagem enviada com sucesso!";
      status.style.color = "#4caf50";
      form.reset();
    } else {
      status.textContent = "Erro ao enviar. Tente novamente.";
      status.style.color = "#ff5252";
    }
  } catch (err) {
    status.textContent = "Erro de conexão.";
    status.style.color = "#ff5252";
  }
});
