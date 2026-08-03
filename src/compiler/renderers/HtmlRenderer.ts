import { Resume } from "../../models/resume";
import { Renderer } from "./renderer";
import { Template } from "../templates/Template";
import { ModernTemplate } from "../templates/ModernTemplate";

export class HtmlRenderer implements Renderer {
  constructor(private readonly template: Template = new ModernTemplate()) {}

  render(resume: Resume): string {
    return this.template.render(resume);
  }
}
