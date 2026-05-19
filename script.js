
  const frases = [
    "Gracias por ser ese rayo de sol que alumbra mis dias grises",
    "si me dieran la oportunidad de regalarte la luna... te regalaria el universo entero",
    "aveces dices que te ves gorda pero yo solo veo a la mujer mas hermosa del mundo",
    "y si mil personas te abandonan o te tratan mal, yo siempre voy a estar aqui para quererte y cuidarte",
    "ninguna mala racha dura para siempre, pero yo estare aqui contigo para siempre",
    "ningun cafe me hizo tan adicto como el cafe de tus ojos me hiceron adicto a ti",
    "cuando pienses que todos te traten mal, recuerda que yo jamas te lastimaria en lo que me queda de vida",
    "solo hay una cosa que no tiene fin en el universo, y es mi querer por ti",
    "y si vives 100 años, estare 85 diciendo lo wapa que eres",
    "si me dieran a elegir entre respirar o amarte, usaria mi ultimo aliento para decirte que te quiero"

  ];

  let hojasEnPantalla = 0;
  let siguienteFrase = 0;
  const maxHojas = 10;
function crearHoja(){

  if(hojasEnPantalla >= maxHojas) return;

  hojasEnPantalla++;

  const hoja = document.createElement("div");
  hoja.classList.add("falling-leaf");

  const left = Math.random() * (window.innerWidth - 40);

  hoja.style.left = left + "px";

  // iniciar arriba
  hoja.style.top = "-100px";

  const duration = 4 + Math.random() * 3;

  hoja.style.animationDuration = duration + "s";

  hoja.style.opacity = 0.8 + Math.random() * 0.2;

  const texto = document.createElement("span");

  texto.innerText = frases[siguienteFrase];
  siguienteFrase = (siguienteFrase + 1) % frases.length;

  hoja.appendChild(texto);

  document.body.appendChild(hoja);

  hoja.addEventListener("animationend", () => {

    // detener animación
    hoja.style.animation = "none";

    // fijar posición final
    hoja.style.top = (window.innerHeight - 150) + "px";

  });



  }

  // esperar a que crezca el árbol
  setTimeout(()=>{

    const intervalo = setInterval(()=>{

      crearHoja();

      if(hojasEnPantalla >= maxHojas){
        clearInterval(intervalo);
      }

    },700);

  },5000);


// ============================
// DRAG & DROP DE LAS HOJAS
// ============================
// ============================
// DRAG + GRAVEDAD
// ============================
// ============================
// DRAG & DROP + GRAVEDAD
// ============================

let hojaSeleccionada = null;

const suelo = window.innerHeight - 150;

// AGARRAR HOJA
document.addEventListener("mousedown", (e) => {

  const hoja = e.target.closest(".falling-leaf");

  if(!hoja) return;

  hojaSeleccionada = hoja;

  hoja.style.cursor = "grabbing";

  hoja.style.zIndex = 999;

  // detener cualquier animación
  hoja.style.animation = "none";

});

// MOVER HOJA
document.addEventListener("mousemove", (e) => {

  if(!hojaSeleccionada) return;

  hojaSeleccionada.style.left =
    (e.clientX - 15) + "px";

  hojaSeleccionada.style.top =
    (e.clientY - 15) + "px";

});

// SOLTAR HOJA
document.addEventListener("mouseup", () => {

  if(!hojaSeleccionada) return;

  const hoja = hojaSeleccionada;

  hoja.style.cursor = "grab";

  let topActual =
    parseFloat(hoja.style.top);

  // si está en el aire
  if(topActual < suelo){

    let velocidad = 0;

    function caer(){

      velocidad += 0.01;

      topActual += velocidad;

      // rotación bonita
      hoja.style.transform =
        `rotate(${topActual * 2}deg)`;

      // tocar suelo
      if(topActual >= suelo){

        hoja.style.top = suelo + "px";

        hoja.style.transform =
          `rotate(${Math.random()*360}deg)`;

        return;
      }

      hoja.style.top = topActual + "px";

      requestAnimationFrame(caer);

    }

    requestAnimationFrame(caer);

  }

  hojaSeleccionada = null;

});