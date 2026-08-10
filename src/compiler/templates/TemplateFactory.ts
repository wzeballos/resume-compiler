import { UnknownTemplateException } from "../../errors/UnknownTemplateException";
import { Template } from "./Template";
import { ModernTemplate } from "./modern";
import { AtsTemplate } from "./ats";

export class TemplateFactory {
  static create(name: string): Template {
    switch (name) {
      case "modern":
        return new ModernTemplate();
      case "ats":
        return new AtsTemplate();
      default:
        throw new UnknownTemplateException(name);
    }
  }
}
