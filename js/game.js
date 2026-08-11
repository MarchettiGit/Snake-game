var canvas = document.getElementById("jogo");
var context = canvas.getContext("2d");
var pontuacao = document.getElementById("pontos");
var telaGameOver = document.getElementById("gameOver");
var pontuacaoFinal = document.getElementById("pontuacaoFinal");
var botaoReiniciar = document.getElementById("reiniciar");

var velocidade = 20;
var direcao = "baixo";
var jogoRodando = true;

const cobra = [
    { x: 100, y: 100 },
    { x: 80, y: 100 },
    { x: 60, y: 100 }
];

var comida = {
    x: 0,
    y: 0
};
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowUp" && direcao !== "baixo") {
        direcao = "cima";
    }

    if (event.key === "ArrowLeft" && direcao !== "direita") {
        direcao = "esquerda";
    }

    if (event.key === "ArrowDown" && direcao !== "cima") {
        direcao = "baixo";
    }

    if (event.key === "ArrowRight" && direcao !== "esquerda") {
        direcao = "direita";
    }
});

function gerarComida() {

    do {

        comida.x = Math.floor(Math.random() * 20) * 20;
        comida.y = Math.floor(Math.random() * 20) * 20;

    } while (verificarComidaNaCobra());
}
function verificarComidaNaCobra() {

    for (var i = 0; i < cobra.length; i++) {

        if (
            comida.x === cobra[i].x &&
            comida.y === cobra[i].y
        ) {
            return true;
        }
    }

    return false;
}

function verificarColisaoCorpo() {

    for (var i = 1; i < cobra.length; i++) {

        if (
            cobra[0].x === cobra[i].x &&
            cobra[0].y === cobra[i].y
        ) {
            return true;
        }
    }

    return false;
}


function verificarColisaoParede() {

    if (
        cobra[0].x < 0 ||
        cobra[0].x > 380 ||
        cobra[0].y < 0 ||
        cobra[0].y > 380
    ) {
        return true;
    }

    return false;

}
function atualizarjogo() {


    if (!jogoRodando) {
        return;
    }


    for (var i = cobra.length - 1; i > 0; i--) {

        cobra[i].x = cobra[i - 1].x;
        cobra[i].y = cobra[i - 1].y;
    }


    if (direcao === "direita") {
        cobra[0].x += velocidade;
    }

    if (direcao === "esquerda") {
        cobra[0].x -= velocidade;
    }

    if (direcao === "cima") {
        cobra[0].y -= velocidade;
    }

    if (direcao === "baixo") {
        cobra[0].y += velocidade;
    }


    if (verificarColisaoParede()) {

        finalizarJogo();
        return;
    }


    if (
        cobra[0].x === comida.x &&
        cobra[0].y === comida.y
    ) {


        pontuacao.textContent =
            Number(pontuacao.textContent) + 1;


        cobra.push({
            x: cobra[cobra.length - 1].x,
            y: cobra[cobra.length - 1].y
        });


        gerarComida();
    }

    if (verificarColisaoCorpo()) {

        finalizarJogo();
        return;
    }



    context.clearRect(0, 0, 400, 400);

    context.fillStyle = "red";
    context.fillRect(
        comida.x,
        comida.y,
        20,
        20
    );
    
    context.fillStyle = "green";
    cobra.forEach(function(element) {

        context.fillRect(
            element.x,
            element.y,
            20,
            20
        );

    });
}


function finalizarJogo() {

    jogoRodando = false;

    pontuacaoFinal.textContent = pontuacao.textContent;

    telaGameOver.style.display = "flex";
}


function reiniciarJogo() {


    cobra.length = 0;



    cobra.push(
        { x: 100, y: 100 },
        { x: 80, y: 100 },
        { x: 60, y: 100 }
    );


    direcao = "baixo";



    pontuacao.textContent = "0";



    gerarComida();



    jogoRodando = true;


    telaGameOver.style.display = "none";


    context.clearRect(0, 0, 400, 400);


    context.fillRect(
        comida.x,
        comida.y,
        20,
        20
    );

    cobra.forEach(function(element) {

        context.fillRect(
            element.x,
            element.y,
            20,
            20
        );

    });
}




botaoReiniciar.addEventListener("click", function() {

    reiniciarJogo();

});



gerarComida();

setInterval(atualizarjogo, 200);
