import { ResumeCompiler } from "../src/compiler/ResumeCompiler";
import { ValidationException } from "../src/errors/ValidationException";
import { UnknownTemplateException } from "../src/errors/UnknownTemplateException";
import { ResumeValidator } from "../src/validator/ResumeValidator";
import { HtmlRenderer } from "../src/compiler/renderers/HtmlRenderer";
import { TemplateFactory } from "../src/compiler/templates/TemplateFactory";
import * as markdownParserModule from "../src/compiler/parser/markdownParser";

const validMarkdown = `---
name: John Doe
email: john@example.com
---

# Summary

Experienced software engineer.

## Experience

- **Company**: Acme Corp
  **Position**: Senior Engineer
  **Start Date**: 2020-01
  **End Date**: 2022-12
`;

const invalidMarkdown = `---
name:
email: not-an-email
---
`;

describe("ResumeCompiler", () => {
  let compiler: ResumeCompiler;

  beforeEach(() => {
    compiler = new ResumeCompiler();
    vi.restoreAllMocks();
  });

  it("compiles valid markdown into an HTML string", () => {
    const html = compiler.compile(validMarkdown);

    expect(typeof html).toBe("string");
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("<h1>John Doe</h1>");
    expect(html).toContain("Acme Corp");
  });

  it("calls the markdown parser with the received markdown", () => {
    const parseSpy = vi.spyOn(markdownParserModule, "parseMarkdown");

    compiler.compile(validMarkdown);

    expect(parseSpy).toHaveBeenCalledWith(validMarkdown);
  });

  it("calls the validator with the parsed resume", () => {
    const validateSpy = vi.spyOn(ResumeValidator.prototype, "validate");

    compiler.compile(validMarkdown);

    expect(validateSpy).toHaveBeenCalledTimes(1);
  });

  it("calls the renderer when the resume is valid", () => {
    const renderSpy = vi.spyOn(HtmlRenderer.prototype, "render");

    compiler.compile(validMarkdown);

    expect(renderSpy).toHaveBeenCalledTimes(1);
  });

  it("does not call the renderer when the resume is invalid", () => {
    const renderSpy = vi.spyOn(HtmlRenderer.prototype, "render");

    expect(() => compiler.compile(invalidMarkdown)).toThrow(ValidationException);
    expect(renderSpy).not.toHaveBeenCalled();
  });

  it("throws a ValidationException carrying the full ValidationResult when invalid", () => {
    try {
      compiler.compile(invalidMarkdown);
      expect.unreachable("compile() should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationException);
      const exception = error as ValidationException;
      expect(exception.validationResult.valid).toBe(false);
      expect(exception.validationResult.errors.length).toBeGreaterThan(0);
    }
  });

  it('uses the "modern" template by default', () => {
    const createSpy = vi.spyOn(TemplateFactory, "create");

    new ResumeCompiler();

    expect(createSpy).toHaveBeenCalledWith("modern");
  });

  it("uses the template name passed to its constructor", () => {
    const createSpy = vi.spyOn(TemplateFactory, "create");

    new ResumeCompiler("modern");

    expect(createSpy).toHaveBeenCalledWith("modern");
  });

  it("throws UnknownTemplateException for an unknown template name", () => {
    expect(() => new ResumeCompiler("nonexistent")).toThrow(UnknownTemplateException);
  });
});
