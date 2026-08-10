import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runCompile, program } from "../src/cli/index";
import { ResumeCompiler } from "../src/compiler/ResumeCompiler";

const validMarkdown = `---
name: John Doe
email: john@example.com
---

# Summary

Experienced software engineer.
`;

const invalidMarkdown = `---
name:
email: not-an-email
---
`;

describe("CLI", () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "resume-cli-"));
    process.exitCode = undefined;
    vi.restoreAllMocks();
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
    process.exitCode = undefined;
  });

  it("prints the compiled HTML to stdout when no output file is given", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, validMarkdown, "utf-8");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

    runCompile(file);

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy.mock.calls[0][0]).toContain("<h1>John Doe</h1>");
  });

  it("writes the compiled HTML to the file given via -o", () => {
    const file = join(dir, "resume.md");
    const outFile = join(dir, "resume.html");
    writeFileSync(file, validMarkdown, "utf-8");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

    runCompile(file, { output: outFile });

    expect(logSpy).not.toHaveBeenCalled();
    expect(readFileSync(outFile, "utf-8")).toContain("<h1>John Doe</h1>");
  });

  it("shows a friendly message when the markdown file does not exist", () => {
    const missingFile = join(dir, "missing.md");
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    runCompile(missingFile);

    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy.mock.calls[0][0]).toContain(missingFile);
  });

  it("exits with code 1 and prints validation errors for an invalid resume", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, invalidMarkdown, "utf-8");
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    runCompile(file);

    expect(process.exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalled();
  });

  it("invokes ResumeCompiler.compile with the file contents", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, validMarkdown, "utf-8");
    vi.spyOn(console, "log").mockImplementation(() => undefined);
    const compileSpy = vi.spyOn(ResumeCompiler.prototype, "compile");

    runCompile(file);

    expect(compileSpy).toHaveBeenCalledTimes(1);
    expect(compileSpy).toHaveBeenCalledWith(validMarkdown);
  });

  it("registers a --template option on the compile command", () => {
    const compileCommand = program.commands.find(command => command.name() === "compile");

    const templateOption = compileCommand?.options.find(option =>
      option.long ? option.long === "--template" : false
    );

    expect(templateOption).toBeDefined();
  });

  it("compiles successfully when --template modern is given", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, validMarkdown, "utf-8");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

    runCompile(file, { template: "modern" });

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy.mock.calls[0][0]).toContain("<h1>John Doe</h1>");
  });

  it("shows a friendly message when the template does not exist", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, validMarkdown, "utf-8");
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    runCompile(file, { template: "nonexistent" });

    expect(process.exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalled();
  });
});
