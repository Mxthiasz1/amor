function mostrarAmor() {
    const mensagem = document.getElementById("mensagem-amor");
    const carta = document.getElementById("carta");

    mensagem.style.display = "block";

    // Mostrar carta
    carta.classList.remove("hidden");

    // Ativar animação depois de aparecer
    setTimeout(() => {
        carta.querySelector(".envelope").classList.add("abrir");
    }, 300);

    // Corações
    for (let i = 0; i < 25; i++) {
        criarCoracao();
    }
}

// FOTOS FLUTUANTES - POSIÇÃO E MOVIMENTO ALEATÓRIO
const fotos = document.querySelectorAll(".floating-photo");

fotos.forEach((foto) => {
    // LIMITAR ÁREA (não deixa sair da tela)
    const top = 10 + Math.random() * 70;   // entre 10% e 80%
    const left = 10 + Math.random() * 70;  // entre 10% e 80%

    foto.style.top = top + "vh";
    foto.style.left = left + "vw";

    // movimento mais suave
    const duracao = 25 + Math.random() * 15;
    foto.style.animationDuration = `${duracao}s, 2.5s`;

    // delay suave
    const delay = Math.random() * 4;
    foto.style.animationDelay = `${delay}s, ${delay}s`;
});