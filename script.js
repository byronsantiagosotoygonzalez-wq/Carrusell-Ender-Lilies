document.addEventListener('DOMContentLoaded', function () {
    const carrusell = document.getElementById('carrusell');
    const track = document.getElementById('carrusell-track');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const contenedorPuntos = document.getElementById('carrusel-indicadores');

    const slides = Array.from(track.querySelectorAll('.carrusell_slide'));
    const totalSlide = slides.length;

    let indiceActual = 0;
    let autoplayId = null;
    const INTERVALO_AUTOPLAY = 4000;

    slides.forEach(function (_, index) {
        const punto = document.createElement('button');
        punto.classList.add('carrusell_punto');
        punto.setAttribute('aria-label', 'Ir a la imagen ' + (index + 1));

        punto.addEventListener('click', function () {
            irASlide(index);
            reiniciarAutoplay();
        });

        contenedorPuntos.appendChild(punto);
    });

    const puntos = Array.from(contenedorPuntos.querySelectorAll('.carrusell_punto'));

    function irASlide(index) {
        if (index < 0) {
            index = totalSlide - 1;
        } else if (index >= totalSlide) {
            index = 0;
        }

        indiceActual = index;
        const porcentaje = -indiceActual * 100;
        track.style.transform = 'translateX(' + porcentaje + '%)';

        actualizarPuntoActivo();
    }

    function actualizarPuntoActivo() {
        puntos.forEach(function (punto, index) {
            punto.classList.toggle('carrusell_punto--activo', index === indiceActual);
        });
    }

    function slideSiguiente() {
        irASlide(indiceActual + 1);
    }

    function slideAnterior() {
        irASlide(indiceActual - 1);
    }

    btnNext.addEventListener('click', function () {
        slideSiguiente();
        reiniciarAutoplay();
    });

    btnPrev.addEventListener('click', function () {
        slideAnterior();
        reiniciarAutoplay();
    });

    function iniciarAutoplay() {
        autoplayId = setInterval(slideSiguiente, INTERVALO_AUTOPLAY);
    }

    function detenerAutoplay() {
        clearInterval(autoplayId);
    }

    function reiniciarAutoplay() {
        detenerAutoplay();
        iniciarAutoplay();
    }

    carrusell.addEventListener('mouseenter', detenerAutoplay);
    carrusell.addEventListener('mouseleave', iniciarAutoplay);

    let posicionInicioX = 0;
    let arrastrando = false;

    track.addEventListener('pointerdown', function (evento) {
        arrastrando = true;
        posicionInicioX = evento.clientX;
        detenerAutoplay();
    });

    track.addEventListener('pointerup', function (evento) {
        if (!arrastrando) return;
        arrastrando = false;

        const posicionFinX = evento.clientX;
        const diferencia = posicionFinX - posicionInicioX;
        const UMBRAL_MINIMO = 50;

        if (diferencia > UMBRAL_MINIMO) {
            slideAnterior();
        } else if (diferencia < -UMBRAL_MINIMO) {
            slideSiguiente();
        }

        iniciarAutoplay();
    });

    track.addEventListener('pointerleave', function () {
        arrastrando = false;
    });

    carrusell.setAttribute('tabindex', '0');

    carrusell.addEventListener('keydown', function (evento) {
        if (evento.key === 'ArrowRight') {
            slideSiguiente();
            reiniciarAutoplay();
        } else if (evento.key === 'ArrowLeft') {
            slideAnterior();
            reiniciarAutoplay();
        }
    });

    irASlide(0);
    iniciarAutoplay();
});