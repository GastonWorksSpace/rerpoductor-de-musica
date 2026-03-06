function muestraValorPorConsola(valorAMostrar)  {
  console.log("El valor  es" , valorAMostrar );

}
const tituloCancion = document.querySelector(".reproductorMusica h1");

const nombreArtista = document.querySelector(".reproductorMusica p");


const progreso = document.getElementById("progreso");
const cancion = document.getElementById("cancion");


const iconoControl = document.getElementById("iconoControl");
const botonReproducirPausar = document.querySelector(".controles button.botonReproducirPausar");

const botonAtras = document.querySelector(".controles button.atras");
const botonAdelante = document.querySelector(".controles button.adelante");


const canciones = [
  {
    titulo:"hitslab-no-copyright-music-motivational-uplifting",
    autor:"hitslab",
    fuente:"../assets/music/hitslab-no-copyright-music-motivational-uplifting.mp3"
  },
  {
    titulo:"rockot-resonance-of-infinity",
    autor:"Rockot",
    fuente:"../assets/music/rockot-resonance-of-infinity-174138.mp3"
  },
  {
    titulo:"vibedepot",
    autor:"VibeDepot",
    fuente:"../assets/music/vibedepot-free-rock-446606.mp3"
  }
];


let indiceCancionActual = 0;

function actualizaInfoCancion() {
 tituloCancion.textContent = canciones [indiceCancionActual].titulo;
 nombreArtista.textContent = canciones [indiceCancionActual].autor;
 cancion.src = canciones[indiceCancionActual].fuente;
 cancion.addEventListener("loadeddata", function(){});

};


cancion.addEventListener("loadedmetada", () => {
  progreso.max = cancion.duration;
  progreso.value = cancion.currentTime;
})

botonReproducirPausar.addEventListener("click", reproducirPausar);

function reproducirCancion() {
  cancion.play().catch(error => { console.log("El error es: ", error); });
  iconoControl.classList.remove("bi-play-fill");
  iconoControl.classList.add("bi-pause-circle-fill");
};

function pausarCancion() {
  cancion.pause();
  iconoControl.classList.remove("bi-pause-circle-fill");
  iconoControl.classList.add("bi-play-fill");
}

function reproducirPausar() {
  if(cancion.paused) {
    reproducirCancion();
    
  } else{
      pausarCancion();
  };
};

cancion.addEventListener("timeupdate",() => {
  if(!cancion.paused) {
    progreso.value = cancion.currentTime;
  }

});

progreso.addEventListener("input", () => {
  cancion.currentTime = progreso.value;

});


// Reproduce la musica automaticamente cuando el usuario suelta el puntito del input 
progreso.addEventListener("change", () => {
  reproducirCancion();
});

actualizaInfoCancion();


botonAdelante.addEventListener("click", () => {
  indiceCancionActual = (indiceCancionActual + 1) % canciones.length;
  actualizaInfoCancion();
  reproducirCancion();
});

botonAtras.addEventListener("click", () => {
  indiceCancionActual = (indiceCancionActual - 1 + canciones.length) % canciones.length;
  actualizaInfoCancion();
  reproducirCancion();
});