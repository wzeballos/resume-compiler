import { AtsTemplate } from "../src/compiler/templates/ats";
import { TemplateFactory } from "../src/compiler/templates/TemplateFactory";
import { HtmlRenderer } from "../src/compiler/renderers/HtmlRenderer";
import { Resume } from "../src/models/resume";

describe("AtsTemplate", () => {
  const resume: Resume = {
    header: {
      name: "John Doe",
      email: "john@example.com",
    },
    summary: { content: "Experienced software engineer." },
    experience: [
      {
        company: "Acme Corp",
        position: "Senior Engineer",
        startDate: "2020-01",
        endDate: "2022-12",
      },
    ],
    education: [
      {
        institution: "MIT",
        degree: "BS Computer Science",
        startDate: "2016-09",
        endDate: "2020-05",
      },
    ],
    skills: [],
    languages: [],
    projects: [],
    certifications: [],
  };

  it("generates valid HTML", () => {
    const html = new AtsTemplate().render(resume);
    expect(typeof html).toBe("string");
    expect(html).toContain("<!DOCTYPE html>");
  });

  it("contains Summary", () => {
    const html = new AtsTemplate().render(resume);
    expect(html).toContain("Summary");
    expect(html).toContain("Experienced software engineer.");
  });

  it("contains Experience", () => {
    const html = new AtsTemplate().render(resume);
    expect(html).toContain("Experience");
    expect(html).toContain("Acme Corp");
  });

  it("contains Education", () => {
    const html = new AtsTemplate().render(resume);
    expect(html).toContain("Education");
    expect(html).toContain("MIT");
  });
});

describe("TemplateFactory with ats", () => {
  it('returns an AtsTemplate for "ats"', () => {
    const template = TemplateFactory.create("ats");
    expect(template).toBeInstanceOf(AtsTemplate);
  });
});

describe("HtmlRenderer with AtsTemplate", () => {
  it("renders using an injected AtsTemplate", () => {
    const resume: Resume = {
      header: { name: "Jane Doe", email: "jane@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };
    const renderer = new HtmlRenderer(new AtsTemplate());

    const html = renderer.render(resume);

    expect(html).toBe(new AtsTemplate().render(resume));
  });
});
