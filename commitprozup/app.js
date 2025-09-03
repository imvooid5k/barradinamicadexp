const patentes = ["Novato", "Aprendiz", "Veterano", "Mestre"];
let xpAtual = 0;
let xpMaximo = 100;
let nivel = 0;


const barra = document.getElementById("barra-xp");
const texto = document.getElementById("texto-xp");
const upload = document.getElementById("upload-arquivo");
const patente = document.getElementById("patente");

upload.addEventListener("change", () => {
    ganharXP(20);
});

function ganharXP(valor) {
    xpAtual += valor;

    if (xpAtual >= xpMaximo) {
        xpAtual -=  xpMaximo;
        nivel++;
        xpMaximo += 50;
        alert("🚀 Você subiu para o nivel " + (nivel+1));
    }
    atualizarInterface();
}

function atualizarInterface() {
    barra.value = xpAtual
    barra.max = xpMaximo;
    texto.innerText = `${xpAtual} / ${xpMaximo} XP (Nível ${nivel+1})`;
    patente.innerText = "Patente " + (patentes[nivel] || patentes[patentes.lenght - 1]);
}

localStorage.setItem("xpAtual", xpAtual);
let salvo = localStorage.getItem("xpAtual");