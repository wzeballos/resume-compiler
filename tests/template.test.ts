import { ModernTemplate } from "../src/compiler/templates/ModernTemplate";
import { HtmlRenderer } from "../src/compiler/renderers/HtmlRenderer";
import { Resume } from "../src/models/resume";

describe("ModernTemplate", () => {
  const resume: Resume = {
    header: {
      name: "John Doe",
      email: "john@example.com",
    },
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

  it("generates HTML", () => {
    const html = new ModernTemplate().render(resume);
    expect(typeof html).toBe("string");
    expect(html).toContain("<!DOCTYPE html>");
  });

  it("includes the resume name", () => {
    const html = new ModernTemplate().render(resume);
    expect(html).toContain("<h1>John Doe</h1>");
  });

  it("includes Experience", () => {
    const html = new ModernTemplate().render(resume);
    expect(html).toContain("<h2>Experience</h2>");
    expect(html).toContain("<h3>Acme Corp</h3>");
  });

  it("includes Education", () => {
    const html = new ModernTemplate().render(resume);
    expect(html).toContain("<h2>Education</h2>");
    expect(html).toContain("<h3>MIT</h3>");
  });
});

describe("HtmlRenderer delegation", () => {
  it("delegates rendering to the provided template", () => {
    const fakeTemplate = { render: () => "<fake-html/>" };
    const renderer = new HtmlRenderer(fakeTemplate);

    const html = renderer.render({} as Resume);

    expect(html).toBe("<fake-html/>");
  });

  it("produces output equivalent to ModernTemplate by default", () => {
    const resume: Resume = {
      header: { name: "Jane Doe", email: "jane@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    const renderer = new HtmlRenderer();
    const template = new ModernTemplate();

    expect(renderer.render(resume)).toBe(template.render(resume));
  });
});
