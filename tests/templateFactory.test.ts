import { TemplateFactory } from "../src/compiler/templates/TemplateFactory";
import { ModernTemplate } from "../src/compiler/templates/modern";
import { UnknownTemplateException } from "../src/errors/UnknownTemplateException";

describe("TemplateFactory", () => {
  it('returns a ModernTemplate for "modern"', () => {
    const template = TemplateFactory.create("modern");
    expect(template).toBeInstanceOf(ModernTemplate);
  });

  it("throws UnknownTemplateException for an unknown template name", () => {
    expect(() => TemplateFactory.create("nonexistent")).toThrow(UnknownTemplateException);
  });
});
