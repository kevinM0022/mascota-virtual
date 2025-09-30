let nombreMascota = prompt("¿Cómo se llama tu mascota?");
let hambre = 50;
let felicidad = 50;
let energia = 50;

function mostrarEstado() {
  console.log(`🐾 ${nombreMascota} -> Hambre: ${hambre} | Felicidad: ${felicidad} | Energía: ${energia}`);
}

mostrarEstado();

const alimentar = function(puntosHambre) {
  hambre += puntosHambre;
  if (hambre > 100) hambre = 100;
  console.log(`🍗 ¡Qué rico! Hambre ahora en: ${hambre}`);
};

const jugar = (puntosFelicidad) => {
  felicidad += puntosFelicidad;
  energia -= 10;

  if (felicidad > 100) felicidad = 100;
  if (energia < 0) energia = 0;

  console.log(`🎾 ¡A jugar! Felicidad: ${felicidad}, Energía: ${energia}`);
};

alimentar(30);
jugar(25);
mostrarEstado();

const simularPasoDelTiempo = (horas) => {
  for (let i = 1; i <= horas; i++) {
    hambre -= 5;
    felicidad -= 3;
    energia -= 2;

    if (hambre < 0) hambre = 0;
    if (felicidad < 0) felicidad = 0;
    if (energia < 0) energia = 0;

    console.log(`⏳ Hora ${i}: Tiempo pasó...`);
  }
};

function revisarEstado() {
  if (hambre < 20) {
    console.log("⚠️ ¡Tengo mucha hambre!");
    if (energia < 15) {
      console.log("💤 Y estoy muy cansado...");
    }
  }

  let nivelFelicidad = 0;
  if (felicidad > 80) nivelFelicidad = 1;
  else if (felicidad >= 50) nivelFelicidad = 2;
  else if (felicidad < 50) nivelFelicidad = 3;

  switch (nivelFelicidad) {
    case 1:
      console.log("😀 ¡Estoy muy feliz!");
      break;
    case 2:
      console.log("🙂 Me siento bien, pero podríamos jugar.");
      break;
    case 3:
      console.log("😢 Me siento un poco triste...");
      break;
    default:
      console.log("🚨 Necesito atención.");
  }
}

simularPasoDelTiempo(5);
revisarEstado();
mostrarEstado();

let mascotaViva = true;
let contador = 0;

while (mascotaViva) {
  console.log(`\n--- CICLO ${contador + 1} ---`);
  mostrarEstado();
  revisarEstado();

  hambre -= 3;
  felicidad -= 2;
  energia -= 1;

  if (hambre <= 0 || felicidad <= 0) {
    mascotaViva = false;
    console.log("💀 Juego terminado. Tu mascota ya no puede continuar.");
  }

  contador++;
  if (contador >= 10) break;
}
