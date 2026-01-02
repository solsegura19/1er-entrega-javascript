// Constantes
const DURACION_SESION = 60;
const PRECIO_SESION = 15000;

// Array de terapias (solo como lista conceptual)
const terapias = [
"Reiki",
"Registros Akáshicos",
"Sanación Esenia",
"Neuro biodescodificación"
];

// Variables
let terapiaElegida = "";
let opcionUsuario = "";

function mostrarTerapias() 
{return (
    "Terapias disponibles:\n" +
    "1. Reiki\n" +
    "2. Registros Akáshicos\n" +
    "3. Sanación Esenia\n" +
    "4. Neuro biodescodificación\n");
}

// elegir la terapia

function elegirTerapia() {
  opcionUsuario = prompt(
    mostrarTerapias() + "\nIngresá el número de la terapia:");

if (opcionUsuario === "1") 
    {terapiaElegida = "Reiki";} 
    else if (opcionUsuario === "2") 
        {terapiaElegida = "Registros Akáshicos";} 
    else if (opcionUsuario === "3") 
        {terapiaElegida = "Sanación Esenia";} 
    else if (opcionUsuario === "4") 
        {terapiaElegida = "Neuro biodescodificación";}
    else {alert("Opción inválida");
        elegirTerapia();
    return;
  }

  alert("Elegiste: " + terapiaElegida);
  console.log("Terapia elegida:", terapiaElegida);
}

// Corfirmar sesion
function elegirTerapia() {
  opcionUsuario = prompt(
    mostrarTerapias() + "\nIngresá el número de la terapia:"
  );

  if (opcionUsuario === "1") {
    terapiaElegida = "Reiki";
  } else if (opcionUsuario === "2") {
    terapiaElegida = "Registros Akáshicos";
  } else if (opcionUsuario === "3") {
    terapiaElegida = "Sanación Esenia";
  } else if (opcionUsuario === "4") {
    terapiaElegida = "Neuro biodescodificación";
  } else {
    alert("Opción inválida");
    elegirTerapia();
    return;
  }

  alert("Elegiste: " + terapiaElegida);
  console.log("Terapia elegida:", terapiaElegida);
}

function iniciarSimulador() {
  let continuar = true;

  alert("Bienvenido/a al simulador de terapias holísticas 🌿");

  while (continuar) {
    elegirTerapia();
    confirmarSesion();

    continuar = confirm("¿Querés elegir otra terapia?");
  }

  alert("Gracias por confiar en el acompañamiento holístico 🌸");
} 

console.log("Simulador iniciado");
console.log("Listado de terapias:" + terapias);

