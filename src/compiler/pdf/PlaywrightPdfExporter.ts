import { chromium } from "playwright";
import { PdfExporter } from "./PdfExporter";

export class PlaywrightPdfExporter implements PdfExporter {
  async export(html: string, outputPath: string): Promise<void> {
    const browser = await chromium.launch();

    try {
      const page = await browser.newPage();
      await page.setContent(html);
      await page.pdf({
        path: outputPath,
        format: "A4",
        printBackground: true,
        margin: {
          top: "20mm",
          right: "15mm",
          bottom: "20mm",
          left: "15mm",
        },
      });
    } finally {
      await browser.close();
    }
  }
}
