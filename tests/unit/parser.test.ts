import { parseMarkdown } from "../../src/compiler/parser/markdownParser";

describe("Markdown Parser", () => {
  it("should parse front matter and sections", () => {
    const markdown = `---\nname: John Doe\nemail: john@example.com\n---\n\n# Summary\n\nExperienced software engineer.\n\n## Experience\n\n- **Company**: Acme Corp\n  **Position**: Senior Engineer\n  **Start Date**: 2020-01\n  **End Date**: 2022-12\n\n## Education\n\n- **Institution**: MIT\n  **Degree**: BS Computer Science\n  **Start Date**: 2016-09\n  **End Date**: 2020-05\n`;
    const resume = parseMarkdown(markdown);

    expect(resume).toBeDefined();
    expect(resume.header.name).toBe("John Doe");
    expect(resume.header.email).toBe("john@example.com");
    // Summary from section
    expect(resume.summary?.content).toBe("Experienced software engineer.");
    // Experience
    expect(resume.experience.length).toBe(1);
    const exp = resume.experience[0];
    expect(exp.company).toBe("Acme Corp");
    expect(exp.position).toBe("Senior Engineer");
    expect(exp.startDate).toBe("2020-01");
    expect(exp.endDate).toBe("2022-12");
    // Education
    expect(resume.education.length).toBe(1);
    const edu = resume.education[0];
    expect(edu.institution).toBe("MIT");
    expect(edu.degree).toBe("BS Computer Science");
    expect(edu.startDate).toBe("2016-09");
    expect(edu.endDate).toBe("2020-05");
  });

  it("should handle missing optional fields", () => {
    const markdown = `---
  name: Jane
  ---

  ## Experience

  - **Company**: Test Inc
    **Position**:
  `;

    const resume = parseMarkdown(markdown);

    expect(resume.header.name).toBe("Jane");
    expect(resume.header.email).toBe("");
    expect(resume.experience.length).toBe(1);
    expect(resume.experience[0].company).toBe("Test Inc");
    expect(resume.experience[0].position).toBe("");
  });
});
