// Achica las imágenes muy grandes que se suban desde el panel (por ejemplo, una foto
// de la tapa sacada con el celular), para que el sitio cargue rápido.
// Solo toca la copia publicada en _site/, nunca los originales.
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const carpeta = "_site/images";
const MAXIMO = 1600; // píxeles del lado más largo
const formatos = new Set([".jpg", ".jpeg", ".png", ".webp"]);

for (const nombre of await readdir(carpeta)) {
  const ext = path.extname(nombre).toLowerCase();
  if (!formatos.has(ext)) continue;
  const archivo = path.join(carpeta, nombre);
  const antes = (await stat(archivo)).size;
  const imagen = sharp(archivo, { failOn: "none" }).rotate();
  const { width = 0, height = 0 } = await imagen.metadata();
  if (Math.max(width, height) <= MAXIMO && antes < 400 * 1024) continue;
  let salida = imagen.resize({ width: MAXIMO, height: MAXIMO, fit: "inside", withoutEnlargement: true });
  if (ext === ".png") salida = salida.png({ compressionLevel: 9, palette: true });
  else if (ext === ".webp") salida = salida.webp({ quality: 80 });
  else salida = salida.jpeg({ quality: 82, mozjpeg: true });
  const buffer = await salida.toBuffer();
  if (buffer.length < antes) {
    await writeFile(archivo, buffer);
    console.log(`Imagen optimizada: ${nombre} (${Math.round(antes / 1024)} KB → ${Math.round(buffer.length / 1024)} KB)`);
  }
}
