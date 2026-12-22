import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownItIns from "markdown-it-ins";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/fonts": "fonts" });
  eleventyConfig.addPassthroughCopy({ "src/verificacion": "/" });
  eleventyConfig.addPassthroughCopy({ "src/images/favicon.ico": "favicon.ico" });

  // Markdown: permitir HTML y no procesar los textos como plantillas
  let md;
  eleventyConfig.amendLibrary("md", (lib) => {
    lib.set({ html: true, typographer: false });
    lib.use(markdownItIns); // subrayado del panel: ++texto++
    md = lib;
  });
  eleventyConfig.addFilter("md", (texto) => (texto ? md.render(String(texto)) : ""));
  eleventyConfig.addFilter("mdInline", (texto) => (texto ? md.renderInline(String(texto)) : ""));

  const porOrden = (a, b) => (Number(b.data.orden) || 0) - (Number(a.data.orden) || 0);
  eleventyConfig.addCollection("libros", (api) =>
    api.getFilteredByGlob("src/libros/*.md").sort(porOrden)
  );
  eleventyConfig.addCollection("articulos", (api) =>
    api.getFilteredByGlob("src/articulos/*.md").sort(porOrden)
  );
  eleventyConfig.addCollection("paginas", (api) => api.getFilteredByGlob("src/paginas/*.md"));

  eleventyConfig.addFilter("pagina", (coleccion, slug) =>
    (coleccion || []).find((p) => p.page.fileSlug === slug)
  );
  eleventyConfig.addFilter("otrosLibros", (libros, url, n = 4) => {
    const i = libros.findIndex((l) => l.url === url);
    const resto = [...libros.slice(i + 1), ...libros.slice(0, Math.max(i, 0))];
    return resto.slice(0, n);
  });
  eleventyConfig.addFilter("whatsapp", (numero) => `https://wa.me/${numero}`);
  eleventyConfig.addFilter("isoFecha", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("textoPlano", (html) =>
    String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  );
  eleventyConfig.addFilter("recortar", (texto, n = 160) => {
    const t = String(texto || "");
    return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t;
  });

  // Enlaces externos en pestaña nueva
  eleventyConfig.addTransform("enlacesExternos", function (contenido) {
    if (!(this.page.outputPath || "").endsWith(".html")) return contenido;
    return contenido.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*target=)/g, (m, url) =>
      /emilcestrucchi\.com\.ar/.test(url) ? m : `<a href="${url}" target="_blank" rel="noopener"`
    );
  });
}

export const config = {
  // En la vista previa de GitHub Pages el sitio vive en /nombre-del-repo/; con el dominio propio, en /
  pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
  dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
  markdownTemplateEngine: false,
  htmlTemplateEngine: "njk",
  templateFormats: ["md", "njk"],
};
