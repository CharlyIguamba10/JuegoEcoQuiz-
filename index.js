const musica = new Audio("musica.mp3");
const correcto = new Audio("correcto.mp3");
const incorrecto = new Audio("incorrecto.mp3");

musica.loop = true;
musica.volume = 0.4;

function iniciarMusica(){
    musica.play().catch(()=>{});
}

// bajar volumen en vez de pausar
function bajarMusica(){
    musica.volume = 0.1;
}

// subir volumen
function subirMusica(){
    musica.volume = 0.4;
}

function sonidoCorrecto(){
    correcto.currentTime = 0;
    correcto.play();

    bajarMusica();

    setTimeout(() => {
        subirMusica();
    }, 600);
}

function sonidoIncorrecto(){
    incorrecto.currentTime = 0;
    incorrecto.play();

    bajarMusica();

    setTimeout(() => {
        subirMusica();
    }, 600);
}