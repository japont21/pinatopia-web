// =========================================
// MENÚ DESPLEGABLE PARA CELULAR Y TABLET
// =========================================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// 1. Abrir o cerrar el menú al tocar el botón ☰
menuToggle.addEventListener("click", function () {
    const estaAbierto = navLinks.classList.toggle("active");

    // Cambiamos el ícono entre ☰ (cerrado) y ✕ (abierto)
    menuToggle.textContent = estaAbierto ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", estaAbierto);
});

// 2. Cerrar el menú automáticamente al hacer clic en cualquier enlace
const enlacesMenu = navLinks.querySelectorAll("a");
enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// =========================================
// CONEXIÓN A WHATSAPP
// =========================================
// =========================================
// CONEXIÓN A WHATSAPP
// =========================================
// 1. Número de WhatsApp del emprendimiento (código de país + número sin espacios ni signos)
const NUMERO_WHATSAPP = "573224201589";

// 2. Buscamos el formulario en el HTML usando su id
const formulario = document.getElementById("whatsapp-form");

// 3. Escuchamos el evento "submit"
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    // 4. Capturamos los datos del formulario
    const nombre = document.getElementById("nombre").value.trim();
    const producto = document.getElementById("producto").value;
    const fecha = document.getElementById("fecha").value;
    const tematica = document.getElementById("tematica").value.trim();
    const detalles = document.getElementById("detalles").value.trim();

    // Evita envíos si solo escribieron espacios en blanco
    if (!nombre || !detalles) {
        alert("Por favor escribe tu nombre y los detalles de tu idea para cotizar.");
        return;
    }

    // 5. Armamos el mensaje limpio sin emojis ni asteriscos
    let mensaje = `¡Hola Piñatopia! Mi nombre es ${nombre} y me gustaría cotizar un pedido:\n\n`;
    mensaje += `- Producto: ${producto}\n`;

    if (fecha !== "") {
        mensaje += `- Fecha de celebración: ${fecha}\n`;
    }

    if (tematica !== "") {
        mensaje += `- Temática o personaje: ${tematica}\n`;
    }

    if (detalles !== "") {
        mensaje += `- Detalles: ${detalles}\n`;
    }

    // 6. Codificamos el texto y abrimos WhatsApp de forma aislada
    const mensajeCodificado = encodeURIComponent(mensaje);
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${NUMERO_WHATSAPP}&text=${mensajeCodificado}`;
    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
});

// =========================================
// GALERÍA: FILTROS, CARRUSEL AUTOMÁTICO Y LIGHTBOX
// =========================================
const botonesFiltro = document.querySelectorAll(".filter-btn");
const tarjetasGaleria = document.querySelectorAll(".gallery-item");
const pistaGaleria = document.getElementById("gallery-track");
const carruselGaleria = document.querySelector(".gallery-carousel");
const mensajeVacio = document.getElementById("gallery-empty");
const btnPrev = document.getElementById("gallery-prev");
const btnNext = document.getElementById("gallery-next");

// Guardamos las tarjetas visibles de la categoría actual para navegar en el lightbox
let tarjetasVisibles = [];
let indiceLightbox = 0;

function filtrarGaleria(categoria) {
    tarjetasVisibles = [];

    tarjetasGaleria.forEach(function (tarjeta) {
        if (tarjeta.dataset.category === categoria) {
            tarjeta.classList.remove("hidden");
            tarjetasVisibles.push(tarjeta);
        } else {
            tarjeta.classList.add("hidden");
        }
    });

    pistaGaleria.scrollLeft = 0;

    if (tarjetasVisibles.length === 0) {
        carruselGaleria.classList.add("hidden");
        mensajeVacio.classList.remove("hidden");
    } else {
        carruselGaleria.classList.remove("hidden");
        mensajeVacio.classList.add("hidden");
    }
}

filtrarGaleria("pinatas");

botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
        botonesFiltro.forEach(function (btn) {
            btn.classList.remove("active");
        });
        boton.classList.add("active");

        filtrarGaleria(boton.dataset.filter);
        reiniciarAutoDesplazamiento();
    });
});

// Función que avanza una tarjeta hacia la derecha (y vuelve al inicio al llegar al final)
function avanzarCarrusel() {
    if (seccionGaleria.classList.contains("hidden") ||
        lightbox.classList.contains("open")) { return; }
    const alFinal =
        pistaGaleria.scrollLeft + pistaGaleria.clientWidth >= pistaGaleria.scrollWidth - 10;

    if (alFinal) {
        pistaGaleria.scrollTo({ left: 0, behavior: "smooth" });
    } else {
        // 270px de tarjeta + 22px de espacio = 292px por paso
        pistaGaleria.scrollBy({ left: 292, behavior: "smooth" });
    }
}

// Botones manuales del carrusel (‹ y ›)
btnNext.addEventListener("click", function () {
    avanzarCarrusel();
    reiniciarAutoDesplazamiento();
});

btnPrev.addEventListener("click", function () {
    pistaGaleria.scrollBy({ left: -292, behavior: "smooth" });
    reiniciarAutoDesplazamiento();
});

// Temporizador automático cada 3 segundos
let intervaloCarrusel = setInterval(avanzarCarrusel, 3000);

function reiniciarAutoDesplazamiento() {
    clearInterval(intervaloCarrusel);
    if (lightbox.classList.contains("open")) return;
    intervaloCarrusel = setInterval(avanzarCarrusel, 3000);
}

// Pausamos el movimiento automático cuando el usuario pasa el mouse o toca la galería
carruselGaleria.addEventListener("mouseenter", function () {
    clearInterval(intervaloCarrusel);
});

carruselGaleria.addEventListener("mouseleave", function () {
    reiniciarAutoDesplazamiento();
});

carruselGaleria.addEventListener("touchstart", function () {
    clearInterval(intervaloCarrusel);
}, { passive: true });

carruselGaleria.addEventListener("touchend", function () {
    reiniciarAutoDesplazamiento();
});

// =========================================
// VENTANA EMERGENTE (LIGHTBOX) CON CAMBIO MANUAL
// =========================================
const lightbox = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

// Muestra en el lightbox la foto correspondiente a indiceLightbox
function actualizarVistaLightbox() {
    const tarjetaActual = tarjetasVisibles[indiceLightbox];
    if (!tarjetaActual) return;

    const imagen = tarjetaActual.querySelector("img");
    const titulo = tarjetaActual.querySelector("h3").textContent;

    lightboxImg.src = imagen.src;
    lightboxImg.alt = imagen.alt;
    lightboxCaption.textContent = titulo;
    lightboxCounter.textContent = (indiceLightbox + 1) + " / " + tarjetasVisibles.length;
}

// Abrir ventana emergente al hacer clic en cualquier tarjeta
tarjetasGaleria.forEach(function (tarjeta) {
    tarjeta.addEventListener("click", function () {
        indiceLightbox = tarjetasVisibles.indexOf(tarjeta);
        actualizarVistaLightbox();

        lightbox.classList.add("open");
        lightbox.inert = false;
        document.body.style.overflow = "hidden";
        clearInterval(intervaloCarrusel); // Detenemos el carrusel de fondo mientras mira la foto
    });
});

// Cambiar a la foto anterior o siguiente manualmente (en bucle circular)
function mostrarAnterior() {
    indiceLightbox = (indiceLightbox - 1 + tarjetasVisibles.length) % tarjetasVisibles.length;
    actualizarVistaLightbox();
}

function mostrarSiguiente() {
    indiceLightbox = (indiceLightbox + 1) % tarjetasVisibles.length;
    actualizarVistaLightbox();
}

lightboxPrev.addEventListener("click", mostrarAnterior);
lightboxNext.addEventListener("click", mostrarSiguiente);

function cerrarLightbox() {
    // Quitamos el foco del botón ✕ antes de desactivar el modal
    if (document.activeElement) {
        document.activeElement.blur();
    }
    lightbox.classList.remove("open");
    lightbox.inert = true;
    document.body.style.overflow = "";
    reiniciarAutoDesplazamiento();
}

lightboxClose.addEventListener("click", cerrarLightbox);

lightbox.addEventListener("click", function (evento) {
    if (evento.target === lightbox) {
        cerrarLightbox();
    }
});

// Soporte para teclado: Escape cierra, flecha izquierda/derecha cambia de imagen
document.addEventListener("keydown", function (evento) {
    if (!lightbox.classList.contains("open")) return;

    if (evento.key === "Escape") {
        cerrarLightbox();
    } else if (evento.key === "ArrowRight") {
        evento.preventDefault();
        mostrarSiguiente();
    } else if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        mostrarAnterior();
    }
});

// =========================================
// BOTONES INTELIGENTES DE LOS 4 PLANETAS
// =========================================
const seccionGaleria = document.getElementById("galeria");
const botonesPlanetasGaleria = document.querySelectorAll("[data-categoria]");
const botonPlanetaContacto = document.querySelector("[data-planeta-contacto]");
const btnCerrarGaleria = document.getElementById("close-gallery");

// Planetas 1, 2 y 3: despliegan la galería, activan su pestaña y bajan suavemente
botonesPlanetasGaleria.forEach(function (enlace) {
    enlace.addEventListener("click", function (evento) {
        evento.preventDefault();

        const categoriaElegida = enlace.dataset.categoria;

        // 1. Mostramos la sección de galería
        seccionGaleria.classList.remove("hidden");

        // 2. Activamos el botón de filtro correspondiente (Toppers, Piñatas o Guirnaldas)
        botonesFiltro.forEach(function (btn) {
            if (btn.dataset.filter === categoriaElegida) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // 3. Filtramos las fotos y reiniciamos el carrusel automático
        filtrarGaleria(categoriaElegida);
        reiniciarAutoDesplazamiento();

        // 4. Desplazamos la pantalla suavemente hasta la galería recién abierta
        seccionGaleria.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

// Botón para volver a ocultar la galería
if (btnCerrarGaleria) {
    btnCerrarGaleria.addEventListener("click", function () {
        seccionGaleria.classList.add("hidden");
    });
}

// Planeta 4: lleva directo al formulario y preselecciona la última opción del desplegable
if (botonPlanetaContacto) {
    botonPlanetaContacto.addEventListener("click", function (evento) {
        evento.preventDefault();

        const seccionContacto = document.getElementById("contacto");
        const selectProducto = seccionContacto.querySelector("select");

        if (selectProducto && selectProducto.options.length > 0) {
            selectProducto.selectedIndex = selectProducto.options.length - 1;
        }

        seccionContacto.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}