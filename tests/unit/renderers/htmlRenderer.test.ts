import { HtmlRenderer } from "../../../src/compiler/renderers/HtmlRenderer";
import { Resume } from "../../../src/models/resume";

describe("HtmlRenderer", () => {
  let renderer: HtmlRenderer;

  beforeEach(() => {
    renderer = new HtmlRenderer();
  });

  it("should render a basic resume with name and email", () => {
    const resume: Resume = {
      header: {
        name: "John Doe",
        email: "john@example.com",
      },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h1>John Doe</h1>");
    expect(html).toContain("Email: john@example.com");
  });

  it("should render summary when present", () => {
    const resume: Resume = {
      header: {
        name: "John Doe",
        email: "john@example.com",
      },
      summary: { content: "Experienced software engineer." },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Summary</h2>");
    expect(html).toContain("<p>Experienced software engineer.</p>");
  });

  it("should escape HTML special characters", () => {
    const resume: Resume = {
      header: {
        name: 'John & "Jane" <Doe>',
        email: "john&doe@example.com",
      },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    const html = renderer.render(resume);
    // Check that the ampersand and quotes are escaped in the name
    expect(html).toContain("John &amp; &quot;Jane&quot; &lt;Doe&gt;");
    // Email should be escaped
    expect(html).toContain("john&amp;doe@example.com");
  });

  it("should render experience with company and position", () => {
    const resume: Resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [
        {
          company: "Acme Corp",
          position: "Senior Engineer",
          startDate: "2020-01",
          endDate: "2022-12",
        },
      ],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Experience</h2>");
    expect(html).toContain("<h3>Acme Corp</h3>");
    expect(html).toContain("<h4>Senior Engineer</h4>");
    expect(html).toContain("2020-01 – 2022-12");
  });

  it("should render education with institution and degree", () => {
    const resume: Resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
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

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Education</h2>");
    expect(html).toContain("<h3>MIT</h3>");
    expect(html).toContain("<h4>BS Computer Science</h4>");
    expect(html).toContain("2016-09 – 2020-05");
  });

  it("should render skills when present", () => {
    const resume: Resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
      education: [],
      skills: [
        { name: "TypeScript", level: "advanced", years: 5 },
        { name: "Python", level: "intermediate" },
        { name: "Java", years: 3 },
      ],
      languages: [],
      projects: [],
      certifications: [],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Skills</h2>");
    expect(html).toContain("TypeScript (advanced, 5 years)");
    expect(html).toContain("Python (intermediate)");
    expect(html).toContain("Java (3 years)");
  });

  it("should render languages when present", () => {
    const resume: Resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [
        { language: "English", proficiency: "native" },
        { language: "Spanish", proficiency: "fluent" },
      ],
      projects: [],
      certifications: [],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Languages</h2>");
    expect(html).toContain("English (native)");
    expect(html).toContain("Spanish (fluent)");
  });

  it("should render projects when present", () => {
    const resume: Resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [
        {
          name: "Project Alpha",
          description: "A test project.",
          url: "https://example.com",
          startDate: "2021-01",
          endDate: "2021-12",
          technologies: ["TypeScript", "React"],
          highlights: ["Feature A", "Feature B"],
        },
      ],
      certifications: [],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Projects</h2>");
    expect(html).toContain("Project Alpha");
    expect(html).toContain("A test project.");
    expect(html).toContain("https://example.com");
    expect(html).toContain("2021-01 – 2021-12");
    expect(html).toContain("TypeScript, React");
    expect(html).toContain("Feature A");
    expect(html).toContain("Feature B");
  });

  it("should render certifications when present", () => {
    const resume: Resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [
        {
          name: "AWS Certified Solutions Architect",
          issuingOrganization: "Amazon Web Services",
          dateObtained: "2022-06",
          expirationDate: "2025-06",
          credentialId: "ABC123",
          credentialUrl: "https://example.com/credential",
        },
      ],
    };

    const html = renderer.render(resume);
    expect(html).toContain("<h2>Certifications</h2>");
    expect(html).toContain("AWS Certified Solutions Architect");
    expect(html).toContain("Amazon Web Services");
    expect(html).toContain("2022-06");
    expect(html).toContain("2025-06");
    expect(html).toContain("ABC123");
    expect(html).toContain("https://example.com/credential");
  });
});
