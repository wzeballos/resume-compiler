export class UnknownTemplateException extends Error {
  readonly templateName: string;

  constructor(templateName: string) {
    super(`Unknown template: ${templateName}`);
    this.name = "UnknownTemplateException";
    this.templateName = templateName;
  }
}
