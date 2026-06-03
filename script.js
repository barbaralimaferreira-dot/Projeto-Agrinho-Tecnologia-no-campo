const curiosidadeBtn = document.getElementById("curiosidadeBtn");
const curiosidadeText = document.getElementById("curiosidadeText");

const curiosidades = [
    "O uso de drones na agricultura pode aumentar a produtividade em até 20%.",
    "Sensores inteligentes ajudam a economizar água e fertilizantes.",
    "Tratores autônomos permitem que um único operador gerencie grandes áreas de plantio.",
    "Sistemas de monitoramento por satélite permitem prever pragas antes que causem prejuízos."
];

curiosidadeBtn.addEventListener("click", () => {
    const indice = Math.floor(Math.random() * curiosidades.length);
    curiosidadeText.textContent = curiosidades[indice];
});