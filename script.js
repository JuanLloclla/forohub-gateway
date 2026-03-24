const PING_URL = "https://sparkling-lida-juanlloclla-576c28e9.koyeb.app/actuator/health";
const REDIRECT_URL = "https://sparkling-lida-juanlloclla-576c28e9.koyeb.app/swagger-ui/index.html";

let progress = 0;
let intento = 0;

const status = document.getElementById("status");
const sub = document.getElementById("sub");
const bar = document.getElementById("bar");

const mensajes = [
      'Iniciando servidor...',
      'Conectando a la base de datos...',
      'Ejecutando migraciones Flyway...',
      'Registrando beans de Spring...',
      'Configurando Spring Security...',
      'Casi listo...',
      'Cargando...',
    ];

async function checkBackend(){
    try{
        const response = await fetch(PING_URL);
        const data = await response.json();

        if(data.status === "UP"){
            // backend listo
            onSuccess();
            return;
        }

    } catch(error){
        // sigue intentado
    }
    updateUI();
    setTimeout(checkBackend, 2000);
}

function updateUI() {
  intento++;

  // 🧠 progreso suave (no saltos grandes)
  if (progress < 90) {
    progress += Math.random() * 5; // avanza poquito
    progress = Math.min(progress, 90);
  }

  bar.style.width = progress + "%";

  // cambiar mensaje según avance (no por intento directo)
  const index = Math.min(Math.floor(progress / 15), mensajes.length - 1);
  status.textContent = mensajes[index];
}

function onSuccess(){
    // llenar barra completamente
    progress = 100;
    bar.style.width = "100%";

    // Activa la transición dots → ✅
    document.querySelector(".loader-area").classList.add("success");

    // mensaje final
    status.textContent = "!Servidor listo!";
    sub.textContent = "Redirigiendo a Swagger UI...";

    setTimeout(() => {
        window.location.href = REDIRECT_URL;
    }, 1500); // reintentar cada 1.5 segundos
}

// Pequeño delay inicial para que se vea la animación
setTimeout(checkBackend, 800);