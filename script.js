// Idioma (se recuerda al cambiar de página)
function cambiarIdioma(idioma) {
  document.querySelectorAll("[data-es]").forEach(el => el.textContent = el.dataset[idioma]);
  document.querySelectorAll(".idioma").forEach(b => b.classList.toggle("activo", b.dataset.idioma === idioma));
  document.documentElement.lang = idioma;
  const cv = document.getElementById("btn-cv");
  if (cv) cv.href = idioma === "es" ? "docs/cv-josue-es.pdf" : "docs/cv-josue-eng.pdf";
  try { localStorage.setItem("idioma", idioma); } catch (e) {}
}
document.querySelectorAll(".idioma").forEach(b => b.addEventListener("click", () => cambiarIdioma(b.dataset.idioma)));
let inicial = "es";
try { if (localStorage.getItem("idioma") === "en") inicial = "en"; } catch (e) {}
cambiarIdioma(inicial);

// Galería de demostración
const galeria = document.getElementById("galeria");
if (galeria) {
  const imagen = document.getElementById("imagen-activa");
  let imagenes = [], indice = 0;
  const mostrar = paso => {
    indice = (indice + paso + imagenes.length) % imagenes.length;
    imagen.src = imagenes[indice];
  };
  document.querySelectorAll("[data-galeria]").forEach(b => b.addEventListener("click", () => {
    imagenes = b.dataset.galeria.split(",");
    indice = 0;
    mostrar(0);
    galeria.showModal();
  }));
  document.getElementById("prev").addEventListener("click", () => mostrar(-1));
  document.getElementById("next").addEventListener("click", () => mostrar(1));
  galeria.querySelector(".cerrar").addEventListener("click", () => galeria.close());
}