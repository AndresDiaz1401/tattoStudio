// UNICAMENTE PARA LA ANIMACION DE LOS NUMEROS
const contadores = document.querySelectorAll('.numero');

contadores.forEach(contador => {
  const valorObjetivo = +contador.getAttribute('numeroObjetivo');
  let contadorActual = 0;
  let iniciado = false;

  const actualizarContador = () => {
    const incremento = Math.ceil(valorObjetivo / 100);
    if (contadorActual < valorObjetivo) {
      contadorActual += incremento;
      if (contadorActual > valorObjetivo) contadorActual = valorObjetivo;
      contador.textContent = contadorActual;
      setTimeout(actualizarContador, 20);
    }
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !iniciado) {
        iniciado = true;
        actualizarContador();
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  observer.observe(contador);
});

const testimonios = document.querySelectorAll('.testimonio');
const flechaIzquierda = document.querySelector('.flecha.izquierda');
const flechaDerecha = document.querySelector('.flecha.derecha');

let indiceActual = 0;
let animando = false;

function cambiarTestimonio(direccion) {
  if (animando) return;
  animando = true;

  const testimonioActual = testimonios[indiceActual];
  const claseSalida = 'animacionIzquierda';         // Siempre sale hacia la izquierda
  const claseEntrada = 'animacionDesdeDerecha';     // Siempre entra desde la derecha

  // Animación de salida
  testimonioActual.classList.add(claseSalida);

  testimonioActual.addEventListener('transitionend', function handleTransition() {
    testimonioActual.classList.remove('activo', claseSalida);
    testimonioActual.removeEventListener('transitionend', handleTransition);

    // Calcular nuevo índice (sí cambia dependiendo de dirección)
    indiceActual = direccion === 'derecha'
      ? (indiceActual + 1) % testimonios.length
      : (indiceActual - 1 + testimonios.length) % testimonios.length;

    const nuevoTestimonio = testimonios[indiceActual];

    // Preparar entrada
    nuevoTestimonio.classList.add('activo', claseEntrada);

    // Forzar reflow
    void nuevoTestimonio.offsetHeight;

    // Quitar clase de entrada para que anime
    nuevoTestimonio.classList.remove(claseEntrada);

    // Esperar a que termine para permitir otro cambio
    nuevoTestimonio.addEventListener('transitionend', () => {
      animando = false;
    }, { once: true });
  }, { once: true });
}

flechaDerecha.addEventListener('click', () => cambiarTestimonio('derecha'));
flechaIzquierda.addEventListener('click', () => cambiarTestimonio('izquierda'));

