document.addEventListener("DOMContentLoaded", () => {
  const texto = document.getElementById("text");
  const imagen = document.getElementById("mood-image");
  const contenedor = document.getElementById("mood-container");
  const cuerpo = document.body;

  const emociones = {

    feliz: {
      texto: "¡Hoy me siento feliz!",
      img: "img/feliz.png",
      clase: "happy"
    },
    triste: {
      texto: "Hoy estoy triste.",
      img: "img/triste.png",
      clase: "sad"
    },
    enfadado: {
      texto: "Hoy estoy enfadado.",
      img: "img/enfadado.png",
      clase: "angry"
    },
    preocupado: {
      texto: "Hoy estoy preocupado.",
      img: "img/preocupado.png",
      clase: "worried"
    },
    tranquilo: {
      texto: "Hoy estoy tranquilo.",
      img: "img/tranquilo.png",
      clase: "chill"
    },
    neutral: {
      texto: "Hoy me siento...",
      img: "img/neutral.webp",
      clase: "neutral"
    }
  };

  function cambiarEmocion(emocion) {
    const seleccionada = emociones[emocion];
    
    imagen.classList.add("fade");

    setTimeout(() => {
      texto.textContent = seleccionada.texto;
      imagen.src = seleccionada.img;
      contenedor.className = seleccionada.clase;
      cuerpo.className = seleccionada.clase;
      imagen.classList.remove("fade");

      localStorage.setItem("emocionActual", emocion);
    }, 400);
  }

  document.getElementById("happy").addEventListener("click", () => cambiarEmocion("feliz"));
  document.getElementById("sad").addEventListener("click", () => cambiarEmocion("triste"));
  document.getElementById("angry").addEventListener("click", () => cambiarEmocion("enfadado"));
  document.getElementById("worried").addEventListener("click", () => cambiarEmocion("preocupado"));
  document.getElementById("chill").addEventListener("click", () => cambiarEmocion("tranquilo"));
  document.getElementById("reset").addEventListener("click", () => cambiarEmocion("neutral"));


  const emocionGuardada = localStorage.getItem("emocionActual") || "neutral";
  cambiarEmocion(emocionGuardada);
});