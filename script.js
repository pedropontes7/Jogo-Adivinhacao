let numberToFind = 0;
let attempts = 0;
let attemptsUser = document.getElementById('userAttempts');

function refresh() {
    // gera um numero aleatorio

    numberToFind = Math.floor(Math.random() * 101);
    console.log("Número gerado: " + numberToFind);
    attempts = 0;
    document.getElementById('userAttempts').innerHTML = "Vamos começar?";
    document.getElementById('btnAtualizar').innerHTML = '';

    document.getElementById('btnResposta').disabled = true;
    document.getElementById('btnResposta').innerHTML = '';

}

refresh()

function updateAttemptsMessage() {


    if (attempts == 0) {
        document.getElementById('userAttempts').innerHTML = "Vamos começar?";

    } else if (attempts == 1) {
        document.getElementById('userAttempts').innerHTML = "Você já usou " + attempts + " tentativa. Tá tranquilo.";

    } else if (attempts >= 2 && attempts < 4) {
        document.getElementById('userAttempts').innerHTML = "Você já usou " + attempts + " tentativas. Tá tranquilo.";

    } else if (attempts == 4) {
        document.getElementById('userAttempts').innerHTML = "Você já usou " + attempts + ' tentativas. Você só tem mais <b class="tres">TRÊS tentativas</b>. Preste atenção!';

    } else if (attempts == 5) {
        document.getElementById('userAttempts').innerHTML = "Você já usou " + attempts + ' tentativas. Você só tem mais <b class="duas">DUAS tentativas</b>. Preste atenção!';

    } else if (attempts == 6) {
        document.getElementById('userAttempts').innerHTML = "Você já usou " + attempts + ' tentativas. Essa é sua <b class="ultima">&nbsp;ÚLTIMA CHANCE</b>!';

    } else if (attempts == 7) {
        document.getElementById('userAttempts').innerHTML = "Você já usou todas as suas tentativas. Infelizmente, você perdeu. O número era: " + numberToFind;
        document.getElementById('numberEntered').disabled = true;
        document.getElementById('btnEnviar').disabled = true;
        document.getElementById('btnEnviar').style.backgroundColor = 'gray';
        document.getElementById('btnEnviar').style.color = '#bcbcbcff';
        document.getElementById('btnAtualizar').innerHTML = '<button onclick="refresh()" class="btn-restart">Jogar Novamente</button>';

    }
}

function verifyNumber() {
    let numberEntered = document.getElementById('numberEntered').valueAsNumber;

    if (numberEntered < 0 || numberEntered > 100) {
        alert("Número digitado é inválido. Digite um número entre 0 e 100.")
        return;
    }

    if (numberEntered > numberToFind) {
        attempts++;
        document.getElementById('btnResposta').innerHTML = 'O número que você digitou é <b style="color: #0e6ed5ff">&nbsp;MAIOR</b> que o Número Premiado.';

    } else if (numberEntered < numberToFind) {
        attempts++;
   document.getElementById('btnResposta').innerHTML = 'O número que você digitou é <b style="color: #6b0ed5ff">&nbsp;MENOR</b> que o Número Premiado.';
    }

    if (numberEntered == numberToFind) {
        alert("🚀 Parabéns, você acertou o NÚMERO PREMIADO, e você fez em " + (attempts + 1) + " tentativas.")
           document.getElementById('btnResposta').innerHTML = '<span style="color: #555555">🚀 <b style="color: #0e6ed5ff">Parabéns</b>, você acertou o NÚMERO PREMIADO, e você fez em ' + (attempts + 1) + ' tentativas.</span>';


    }
}

