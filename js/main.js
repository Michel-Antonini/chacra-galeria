/* ===========================
   SCROLL SUAVE AL HACER CLIC EN ENLACES
=========================== */

document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      destino.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

/* ===========================
   LIGHTBOX DE IMÁGENES
=========================== */

const imagenes = document.querySelectorAll('.grid-galeria img');

// Crear el contenedor del lightbox
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
document.body.appendChild(lightbox);

lightbox.style.position = 'fixed';
lightbox.style.top = '0';
lightbox.style.left = '0';
lightbox.style.width = '100%';
lightbox.style.height = '100%';
lightbox.style.background = 'rgba(0,0,0,0.8)';
lightbox.style.display = 'none';
lightbox.style.alignItems = 'center';
lightbox.style.justifyContent = 'center';
lightbox.style.zIndex = '999';

const img = document.createElement('img');
img.style.maxWidth = '90%';
img.style.maxHeight = '90%';
img.style.borderRadius = '10px';
img.style.boxShadow = '0 0 20px rgba(255,255,255,0.3)';
lightbox.appendChild(img);

// Mostrar imagen al hacer clic
imagenes.forEach(image => {
  image.addEventListener('click', e => {
    lightbox.style.display = 'flex';
    img.src = image.src;
    document.body.style.overflow = 'hidden'; // evitar scroll
  });
});

// Cerrar al hacer clic fuera
lightbox.addEventListener('click', e => {
  if (e.target !== img) {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

/* ===========================
   ANIMACIONES AL HACER SCROLL
=========================== */

// Detecta elementos que deben animarse al entrar en vista
const elementosAnimados = document.querySelectorAll('.info, .grid-galeria img, .servicios li, .footer');

const mostrarElemento = (element) => {
  const posicion = element.getBoundingClientRect().top;
  const altoVentana = window.innerHeight;
  if (posicion < altoVentana - 100) {
    element.classList.add('visible');
  }
};

window.addEventListener('scroll', () => {
  elementosAnimados.forEach(el => mostrarElemento(el));
});

// Al cargar por primera vez
document.addEventListener('DOMContentLoaded', () => {
  elementosAnimados.forEach(el => mostrarElemento(el));
});
