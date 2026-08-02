import { parseMarkdown } from "./parser/markdownParser";
import { HtmlRenderer } from "./renderers/HtmlRenderer";
import { ResumeValidator } from "../validator/ResumeValidator";
import { ValidationException } from "../errors/ValidationException";

export class ResumeCompiler {
  private readonly validator: ResumeValidator;
  private readonly renderer: HtmlRenderer;

  constructor() {
    this.validator = new ResumeValidator();
    this.renderer = new HtmlRenderer();
  }

  compile(markdown: string): string {
    const resume = parseMarkdown(markdown);
    const validationResult = this.validator.validate(resume);

    if (!validationResult.valid) {
      throw new ValidationException(validationResult);
    }

    return this.renderer.render(resume);
  }
}
