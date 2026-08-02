import { ResumeValidator } from "../src/validator/ResumeValidator";
import { Resume } from "../src/models/resume";

describe("ResumeValidator", () => {
  let validator: ResumeValidator;

  beforeEach(() => {
    validator = new ResumeValidator();
  });

  const getValidResume = (): Resume => ({
    header: {
      name: "John Doe",
      email: "john@example.com",
      phone: "123456789",
      location: "New York, USA",
      website: "https://johndoe.com",
      LinkedIn: "https://linkedin.com/in/johndoe",
      GitHub: "https://github.com/johndoe",
    },
    summary: {
      content: "Experienced software developer.",
    },
    experience: [
      {
        company: "Acme Corp",
        position: "Software Engineer",
        startDate: "2020-01",
        endDate: "2022-12",
        highlights: ["Developed feature X", "Optimized Y"],
      },
    ],
    education: [
      {
        institution: "MIT",
        degree: "B.S. in Computer Science",
        startDate: "2015-09",
        endDate: "2019-05",
      },
    ],
    skills: [
      { name: "TypeScript", level: "advanced", years: 4 },
      { name: "Node.js", level: "expert", years: 5 },
    ],
    languages: [
      { language: "English", proficiency: "native" },
      { language: "Spanish", proficiency: "intermediate" },
    ],
    projects: [
      {
        name: "Resume Compiler",
        description: "Markdown to PDF/HTML compiler",
        url: "https://github.com/johndoe/resume-compiler",
        startDate: "2023-01",
        endDate: "2023-06",
      },
    ],
    certifications: [
      {
        name: "AWS Certified Solutions Architect",
        issuingOrganization: "Amazon Web Services",
        dateObtained: "2022-06",
        credentialUrl: "https://example.com/cert/123",
      },
    ],
  });

  it("should successfully validate a correct, complete resume", () => {
    const resume = getValidResume();
    const result = validator.validate(resume);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("should fail when name is empty", () => {
    const resume = getValidResume();
    resume.header.name = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "HEADER_NAME_REQUIRED",
        field: "header.name",
      })
    );
  });

  it("should fail when email format is invalid", () => {
    const resume = getValidResume();
    resume.header.email = "not-an-email";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_EMAIL",
        field: "header.email",
      })
    );
  });

  it("should fail when website URL is invalid", () => {
    const resume = getValidResume();
    resume.header.website = "not-a-url";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_URL",
        field: "header.website",
      })
    );
  });

  it("should fail when LinkedIn URL is invalid", () => {
    const resume = getValidResume();
    resume.header.LinkedIn = "not-a-url";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_URL",
        field: "header.LinkedIn",
      })
    );
  });

  it("should fail when GitHub URL is invalid", () => {
    const resume = getValidResume();
    resume.header.GitHub = "not-a-url";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_URL",
        field: "header.GitHub",
      })
    );
  });

  it("should raise a warning when summary is missing", () => {
    const resume = getValidResume();
    delete resume.summary;

    const result = validator.validate(resume);
    expect(result.valid).toBe(true);
    expect(result.warnings).toContainEqual(
      expect.objectContaining({
        code: "SUMMARY_MISSING",
        field: "summary",
      })
    );
  });

  it("should fail when summary exists but is empty", () => {
    const resume = getValidResume();
    resume.summary = { content: "  " };

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "SUMMARY_EMPTY",
        field: "summary.content",
      })
    );
  });

  it("should fail when experience is missing company", () => {
    const resume = getValidResume();
    resume.experience[0].company = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "EXPERIENCE_COMPANY_REQUIRED",
        field: "experience[0].company",
      })
    );
  });

  it("should fail when experience is missing position", () => {
    const resume = getValidResume();
    resume.experience[0].position = "   ";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "EXPERIENCE_POSITION_REQUIRED",
        field: "experience[0].position",
      })
    );
  });

  it("should fail when experience is missing start date", () => {
    const resume = getValidResume();
    resume.experience[0].startDate = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "EXPERIENCE_START_DATE_REQUIRED",
        field: "experience[0].startDate",
      })
    );
  });

  it("should fail when experience has invalid start date format", () => {
    const resume = getValidResume();
    resume.experience[0].startDate = "2020/01/01";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_DATE",
        field: "experience[0].startDate",
      })
    );
  });

  it("should fail when experience end date is before start date", () => {
    const resume = getValidResume();
    resume.experience[0].startDate = "2020-05";
    resume.experience[0].endDate = "2020-01";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_DATE_RANGE",
        field: "experience[0].endDate",
      })
    );
  });

  it("should fail when education has empty institution", () => {
    const resume = getValidResume();
    resume.education[0].institution = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "EDUCATION_INSTITUTION_REQUIRED",
        field: "education[0].institution",
      })
    );
  });

  it("should fail when education has empty degree", () => {
    const resume = getValidResume();
    resume.education[0].degree = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "EDUCATION_DEGREE_REQUIRED",
        field: "education[0].degree",
      })
    );
  });

  it("should fail when education has empty start date", () => {
    const resume = getValidResume();
    resume.education[0].startDate = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "EDUCATION_START_DATE_REQUIRED",
        field: "education[0].startDate",
      })
    );
  });

  it("should fail when education end date is before start date", () => {
    const resume = getValidResume();
    resume.education[0].startDate = "2020-01-15";
    resume.education[0].endDate = "2019-12-15";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_DATE_RANGE",
        field: "education[0].endDate",
      })
    );
  });

  it("should fail when skills contain duplicate names", () => {
    const resume = getValidResume();
    resume.skills.push({ name: "typescript", level: "beginner" });

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "DUPLICATE_SKILL",
        field: "skills[2].name",
      })
    );
  });

  it("should fail when skill years is negative", () => {
    const resume = getValidResume();
    resume.skills[0].years = -1;

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_SKILL_YEARS",
        field: "skills[0].years",
      })
    );
  });

  it("should fail when skill level is invalid", () => {
    const resume = getValidResume();
    resume.skills[0].level = "god" as unknown as
      "beginner" | "intermediate" | "advanced" | "expert";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_SKILL_LEVEL",
        field: "skills[0].level",
      })
    );
  });

  it("should fail when language name is empty", () => {
    const resume = getValidResume();
    resume.languages[0].language = "";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "LANGUAGE_NAME_REQUIRED",
        field: "languages[0].language",
      })
    );
  });

  it("should fail when language proficiency is invalid", () => {
    const resume = getValidResume();
    resume.languages[0].proficiency = "good" as unknown as
      "basic" | "intermediate" | "advanced" | "fluent" | "native";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_LANGUAGE_PROFICIENCY",
        field: "languages[0].proficiency",
      })
    );
  });

  it("should fail when project URL is invalid", () => {
    const resume = getValidResume();
    resume.projects[0].url = "not-a-url";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_URL",
        field: "projects[0].url",
      })
    );
  });

  it("should fail when project end date is before start date", () => {
    const resume = getValidResume();
    resume.projects[0].startDate = "2023-06";
    resume.projects[0].endDate = "2023-01";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_DATE_RANGE",
        field: "projects[0].endDate",
      })
    );
  });

  it("should fail when certification credential URL is invalid", () => {
    const resume = getValidResume();
    resume.certifications[0].credentialUrl = "not-a-url";

    const result = validator.validate(resume);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: "INVALID_URL",
        field: "certifications[0].credentialUrl",
      })
    );
  });
});
