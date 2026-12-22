// "sobre-mi" se muestra dentro de la página de inicio, no tiene página propia.
const conTestimonios = ["emilce", "coaching-literario"];
const motivos = { emilce: "Taller de escritura", "coaching-literario": "Tutorías / acompañamiento literario" };
export default {
  layout: "pagina.njk",
  eleventyComputed: {
    permalink: (data) => (data.page.fileSlug === "sobre-mi" ? false : `/${data.page.fileSlug}.html`),
    testimoniosVisibles: (data) => conTestimonios.includes(data.page.fileSlug),
    motivoFormulario: (data) => motivos[data.page.fileSlug] || "",
  },
};
