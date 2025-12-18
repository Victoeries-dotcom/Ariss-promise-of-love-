/* ===== MODO CLARO / NOCTURNO ===== */
const themeBtn = document.getElementById('themeBtn');
const body = document.body;

// Cargar preferencia guardada
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.add('light');
  themeBtn.textContent = '☀️';
  themeBtn.setAttribute('aria-pressed', 'true');
}

// Alternar tema
themeBtn.addEventListener('click', () => {
  const isLight = body.classList.toggle('light');

  if (isLight) {
    themeBtn.textContent = '☀️';
    themeBtn.setAttribute('aria-pressed', 'true');
    localStorage.setItem('theme', 'light');
  } else {
    themeBtn.textContent = '🌙';
    themeBtn.setAttribute('aria-pressed', 'false');
    localStorage.setItem('theme', 'dark');
  }
});

/* ===== MODAL IMAGEN ===== */
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const cerrar = document.querySelector('.cerrar');

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    modalImg.src = img.src;
    modal.classList.add('activo');
  });
});

// Cerrar modal
cerrar.addEventListener('click', () => {
  modal.classList.remove('activo');
});

// Cerrar al hacer click fuera
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('activo');
  }
});

/* ===== MODAL DE IMÁGENES ===== */

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const cerrar = document.querySelector(".cerrar");

/* Abrir modal al hacer click en tarjetas */
document.querySelectorAll(".card img, .thumb img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

/* Cerrar con la X */
cerrar.addEventListener("click", () => {
  modal.style.display = "none";
});

/* Cerrar al hacer click fuera */
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


