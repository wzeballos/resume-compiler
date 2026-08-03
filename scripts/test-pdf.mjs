import { readFileSync } from "node:fs";
import { PlaywrightPdfExporter } from "../dist/compiler/pdf/PlaywrightPdfExporter.js";

const html = readFileSync("prueba.html", "utf8");

const exporter = new PlaywrightPdfExporter();

await exporter.export(html, "prueba.pdf");

console.log("✅ PDF generado");