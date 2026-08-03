import { chromium } from "playwright";
import type { Browser, Page } from "playwright";
import { PlaywrightPdfExporter } from "../src/compiler/pdf/PlaywrightPdfExporter";

vi.mock("playwright", () => ({
  chromium: {
    launch: vi.fn(),
  },
}));

const html = "<html><body><h1>John Doe</h1></body></html>";
const outputPath = "/tmp/resume.pdf";

describe("PlaywrightPdfExporter", () => {
  let exporter: PlaywrightPdfExporter;
  let pdfMock: ReturnType<typeof vi.fn>;
  let setContentMock: ReturnType<typeof vi.fn>;
  let newPageMock: ReturnType<typeof vi.fn>;
  let closeMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.restoreAllMocks();
    exporter = new PlaywrightPdfExporter();

    pdfMock = vi.fn().mockResolvedValue(Buffer.from("pdf"));
    setContentMock = vi.fn().mockResolvedValue(undefined);
    closeMock = vi.fn().mockResolvedValue(undefined);

    const page = { setContent: setContentMock, pdf: pdfMock } as unknown as Page;
    newPageMock = vi.fn().mockResolvedValue(page);

    const browser = { newPage: newPageMock, close: closeMock } as unknown as Browser;
    vi.mocked(chromium.launch).mockResolvedValue(browser);
  });

  it("launches Chromium via Playwright", async () => {
    await exporter.export(html, outputPath);

    expect(chromium.launch).toHaveBeenCalledTimes(1);
  });

  it("opens a new page", async () => {
    await exporter.export(html, outputPath);

    expect(newPageMock).toHaveBeenCalledTimes(1);
  });

  it("loads the given HTML into the page", async () => {
    await exporter.export(html, outputPath);

    expect(setContentMock).toHaveBeenCalledWith(html);
  });

  it("generates the PDF with A4 format, printBackground and the given output path", async () => {
    await exporter.export(html, outputPath);

    expect(pdfMock).toHaveBeenCalledTimes(1);
    const options = pdfMock.mock.calls[0]?.[0];
    expect(options).toMatchObject({
      path: outputPath,
      format: "A4",
      printBackground: true,
    });
    expect(options?.margin).toBeDefined();
  });

  it("closes the browser after a successful export", async () => {
    await exporter.export(html, outputPath);

    expect(closeMock).toHaveBeenCalledTimes(1);
  });

  it("closes the browser even when generating the PDF throws", async () => {
    const failure = new Error("pdf generation failed");
    pdfMock.mockRejectedValue(failure);

    await expect(exporter.export(html, outputPath)).rejects.toThrow(failure);

    expect(closeMock).toHaveBeenCalledTimes(1);
  });
});
