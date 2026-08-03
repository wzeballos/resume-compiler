export interface PdfExporter {
  export(html: string, outputPath: string): Promise<void>;
}
