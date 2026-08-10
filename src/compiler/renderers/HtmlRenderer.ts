import { Resume } from "../../models/resume";
import { Renderer } from "./renderer";
import { Template, ModernTemplate } from "../templates";

export class HtmlRenderer implements Renderer {
  constructor(private readonly template: Template = new ModernTemplate()) {}

  render(resume: Resume): string {
    return this.template.render(resume);
  }
}
