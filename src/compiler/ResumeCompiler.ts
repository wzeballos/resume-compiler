import { parseMarkdown } from "./parser/markdownParser";
import { HtmlRenderer } from "./renderers/HtmlRenderer";
import { TemplateFactory } from "./templates/TemplateFactory";
import { OptimizationProfile } from "./profiles/OptimizationProfile";
import { ProfileFactory } from "./profiles/ProfileFactory";
import { ResumeValidator } from "../validator/ResumeValidator";
import { ValidationException } from "../errors/ValidationException";

export class ResumeCompiler {
  private readonly validator: ResumeValidator;
  private readonly renderer: HtmlRenderer;
  private readonly profile: OptimizationProfile;

  constructor(templateName: string = "modern", profileName: string = "ats") {
    this.validator = new ResumeValidator();
    this.renderer = new HtmlRenderer(TemplateFactory.create(templateName));
    this.profile = ProfileFactory.create(profileName);
  }

  compile(markdown: string): string {
    const resume = parseMarkdown(markdown);
    const validationResult = this.validator.validate(resume);

    if (!validationResult.valid) {
      throw new ValidationException(validationResult);
    }

    const optimizedResume = this.profile.optimize(resume);
    return this.renderer.render(optimizedResume);
  }
}
