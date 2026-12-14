const galeria = document.querySelector('#galeria-futbol');
const abrir = document.querySelector('[aria-controls="galeria-futbol"]');
const fotos = galeria.querySelector('.galeria-fotos');
const posicion = galeria.querySelector('.galeria-posicion');
const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
let arrastre = null;

function actualizarPosicion() {
  if (fotos.scrollWidth > 0) {
    posicion.value = Math.min(1, (fotos.scrollLeft + fotos.clientWidth) / fotos.scrollWidth);
  }
}

function anchoDePaso() {
  return fotos.children[1].offsetLeft - fotos.children[0].offsetLeft;
}

function desplazarA(left) {
  fotos.scrollTo({
    left,
    behavior: movimientoReducido.matches ? 'instant' : 'smooth',
  });
}

abrir.addEventListener('click', () => {
  galeria.showModal();
  actualizarPosicion();
});

fotos.addEventListener('scroll', actualizarPosicion, { passive: true });
new ResizeObserver(actualizarPosicion).observe(fotos);

fotos.addEventListener('keydown', (evento) => {
  if (evento.key === 'ArrowLeft' || evento.key === 'ArrowRight') {
    evento.preventDefault();
    const direccion = evento.key === 'ArrowLeft' ? -1 : 1;
    desplazarA(fotos.scrollLeft + direccion * anchoDePaso());
  }
});

// El desplazamiento táctil queda a cargo del navegador.
fotos.addEventListener('pointerdown', (evento) => {
  if (evento.pointerType !== 'mouse' || evento.button !== 0) {
    return;
  }

  arrastre = { inicio: evento.clientX, posicion: fotos.scrollLeft };
  fotos.classList.add('arrastrando');
  fotos.setPointerCapture(evento.pointerId);
});

fotos.addEventListener('pointermove', (evento) => {
  if (arrastre && evento.pointerType === 'mouse') {
    fotos.scrollLeft = arrastre.posicion + arrastre.inicio - evento.clientX;
  }
});

fotos.addEventListener('lostpointercapture', () => {
  if (arrastre) {
    const paso = anchoDePaso();
    const destino = Math.round(fotos.scrollLeft / paso) * paso;

    arrastre = null;
    fotos.classList.remove('arrastrando');
    desplazarA(destino);
  }
});
