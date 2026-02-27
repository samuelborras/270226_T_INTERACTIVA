document.addEventListener('DOMContentLoaded', () => {
  const raiz = document.querySelector('.pantalla-cv');
  const botonModo = document.getElementById('modo-btn');
  const botonesNav = document.querySelectorAll('.boton-nav');
  const botonesDesplegar = document.querySelectorAll('.desplegar');

  // 1) Cambio de estado visual (tema) con persistencia.
  const temaGuardado = localStorage.getItem('cv-tema') || 'oscuro';
  raiz.dataset.tema = temaGuardado;
  const actualizarBotonTema = () => {
    const esClaro = raiz.dataset.tema === 'claro';
    botonModo.textContent = esClaro ? 'Modo oscuro' : 'Modo claro';
    botonModo.setAttribute('aria-pressed', esClaro ? 'true' : 'false');
  };
  actualizarBotonTema();

  botonModo.addEventListener('click', () => {
    raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    localStorage.setItem('cv-tema', raiz.dataset.tema);
    actualizarBotonTema();
  });

  // 2) Navegación guiada con scroll suave y estado activo.
  botonesNav.forEach((boton) => {
    boton.addEventListener('click', () => {
      const destino = document.getElementById(boton.dataset.ir);
      if (!destino) return;

      botonesNav.forEach((b) => b.classList.remove('activo'));
      boton.classList.add('activo');
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
      destino.focus();
    });
  });

  // 3) Toggle de sección (acordeón): una abierta a la vez.
  botonesDesplegar.forEach((boton) => {
    boton.addEventListener('click', () => {
      const contenido = document.getElementById(boton.dataset.target);
      if (!contenido) return;

      const estabaAbierto = contenido.classList.contains('abierto');

      botonesDesplegar.forEach((otroBoton) => {
        const otroContenido = document.getElementById(otroBoton.dataset.target);
        if (!otroContenido) return;
        otroContenido.classList.remove('abierto');
        otroBoton.setAttribute('aria-expanded', 'false');
        otroBoton.textContent = '▾';
      });

      if (!estabaAbierto) {
        contenido.classList.add('abierto');
        boton.setAttribute('aria-expanded', 'true');
        boton.textContent = '▴';
      }
    });
  });
});