import { Resume } from "../models/resume";
import { ValidationError } from "./ValidationError";
import { ValidationWarning } from "./ValidationWarning";
import { ValidationResult } from "./ValidationResult";
import { isValidEmail, isValidUrl, isValidDate, parseDate } from "../utils/index";

export class ResumeValidator {
  validate(resume: Resume): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    this.validateHeader(resume.header, errors);
    this.validateSummary(resume.summary, errors, warnings);
    this.validateExperience(resume.experience, errors, warnings);
    this.validateEducation(resume.education, errors, warnings);
    this.validateSkills(resume.skills, errors, warnings);
    this.validateLanguages(resume.languages, errors, warnings);
    this.validateProjects(resume.projects, errors);
    this.validateCertifications(resume.certifications, errors);

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  private validateHeader(header: Resume["header"], errors: ValidationError[]): void {
    if (!header.name || header.name.trim() === "") {
      errors.push({
        code: "HEADER_NAME_REQUIRED",
        field: "header.name",
        message: "Name is required and cannot be empty",
      });
    }

    if (header.email && !isValidEmail(header.email)) {
      errors.push({
        code: "INVALID_EMAIL",
        field: "header.email",
        message: "Email format is invalid",
      });
    }

    this.validateHeaderUrls(header, errors);
  }

  private validateHeaderUrls(header: Resume["header"], errors: ValidationError[]): void {
    if (header.website && !isValidUrl(header.website)) {
      errors.push({
        code: "INVALID_URL",
        field: "header.website",
        message: "Website URL is invalid",
      });
    }

    if (header.LinkedIn && !isValidUrl(header.LinkedIn)) {
      errors.push({
        code: "INVALID_URL",
        field: "header.LinkedIn",
        message: "LinkedIn URL is invalid",
      });
    }

    if (header.GitHub && !isValidUrl(header.GitHub)) {
      errors.push({
        code: "INVALID_URL",
        field: "header.GitHub",
        message: "GitHub URL is invalid",
      });
    }
  }

  private validateSummary(
    summary: Resume["summary"],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    if (!summary) {
      warnings.push({
        code: "SUMMARY_MISSING",
        field: "summary",
        message: "Professional summary is missing",
      });
      return;
    }

    if (!summary.content || summary.content.trim() === "") {
      errors.push({
        code: "SUMMARY_EMPTY",
        field: "summary.content",
        message: "Summary content cannot be empty",
      });
    }
  }

  private validateExperience(
    experienceList: Resume["experience"],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    if (!experienceList || experienceList.length === 0) {
      warnings.push({
        code: "EXPERIENCE_MISSING",
        field: "experience",
        message: "Experience section is empty",
      });
      return;
    }

    experienceList.forEach((exp, index) => {
      if (!exp.company || exp.company.trim() === "") {
        errors.push({
          code: "EXPERIENCE_COMPANY_REQUIRED",
          field: `experience[${index}].company`,
          message: "Experience company is required",
        });
      }

      if (!exp.position || exp.position.trim() === "") {
        errors.push({
          code: "EXPERIENCE_POSITION_REQUIRED",
          field: `experience[${index}].position`,
          message: "Experience position is required",
        });
      }

      this.validateExperienceDates(exp, index, errors);
    });
  }

  private validateExperienceDates(
    exp: Resume["experience"][0],
    index: number,
    errors: ValidationError[]
  ): void {
    if (!exp.startDate || exp.startDate.trim() === "") {
      errors.push({
        code: "EXPERIENCE_START_DATE_REQUIRED",
        field: `experience[${index}].startDate`,
        message: "Experience start date is required",
      });
      return;
    }

    if (!isValidDate(exp.startDate)) {
      errors.push({
        code: "INVALID_DATE",
        field: `experience[${index}].startDate`,
        message: "Experience start date format is invalid",
      });
      return;
    }

    if (exp.endDate) {
      if (!isValidDate(exp.endDate)) {
        errors.push({
          code: "INVALID_DATE",
          field: `experience[${index}].endDate`,
          message: "Experience end date format is invalid",
        });
        return;
      }

      const start = parseDate(exp.startDate);
      const end = parseDate(exp.endDate);
      if (end < start) {
        errors.push({
          code: "INVALID_DATE_RANGE",
          field: `experience[${index}].endDate`,
          message: "Experience end date must be after or equal to start date",
        });
      }
    }
  }

  private validateEducation(
    educationList: Resume["education"],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    if (!educationList || educationList.length === 0) {
      warnings.push({
        code: "EDUCATION_MISSING",
        field: "education",
        message: "Education section is empty",
      });
      return;
    }

    educationList.forEach((edu, index) => {
      if (!edu.institution || edu.institution.trim() === "") {
        errors.push({
          code: "EDUCATION_INSTITUTION_REQUIRED",
          field: `education[${index}].institution`,
          message: "Education institution is required",
        });
      }

      if (!edu.degree || edu.degree.trim() === "") {
        errors.push({
          code: "EDUCATION_DEGREE_REQUIRED",
          field: `education[${index}].degree`,
          message: "Education degree is required",
        });
      }

      this.validateEducationDates(edu, index, errors);
    });
  }

  private validateEducationDates(
    edu: Resume["education"][0],
    index: number,
    errors: ValidationError[]
  ): void {
    if (!edu.startDate || edu.startDate.trim() === "") {
      errors.push({
        code: "EDUCATION_START_DATE_REQUIRED",
        field: `education[${index}].startDate`,
        message: "Education start date is required",
      });
      return;
    }

    if (!isValidDate(edu.startDate)) {
      errors.push({
        code: "INVALID_DATE",
        field: `education[${index}].startDate`,
        message: "Education start date format is invalid",
      });
      return;
    }

    if (edu.endDate) {
      if (!isValidDate(edu.endDate)) {
        errors.push({
          code: "INVALID_DATE",
          field: `education[${index}].endDate`,
          message: "Education end date format is invalid",
        });
        return;
      }

      const start = parseDate(edu.startDate);
      const end = parseDate(edu.endDate);
      if (end < start) {
        errors.push({
          code: "INVALID_DATE_RANGE",
          field: `education[${index}].endDate`,
          message: "Education end date must be after or equal to start date",
        });
      }
    }
  }

  private validateSkills(
    skillsList: Resume["skills"],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    if (!skillsList || skillsList.length === 0) {
      warnings.push({
        code: "SKILLS_MISSING",
        field: "skills",
        message: "Skills section is empty",
      });
      return;
    }

    const seenSkills = new Set<string>();

    skillsList.forEach((skill, index) => {
      if (!skill.name || skill.name.trim() === "") {
        errors.push({
          code: "SKILL_NAME_REQUIRED",
          field: `skills[${index}].name`,
          message: "Skill name is required",
        });
        return;
      }

      const normalized = skill.name.trim().toLowerCase();
      if (seenSkills.has(normalized)) {
        errors.push({
          code: "DUPLICATE_SKILL",
          field: `skills[${index}].name`,
          message: `Duplicate skill name: ${skill.name}`,
        });
      } else {
        seenSkills.add(normalized);
      }

      if (skill.years !== undefined) {
        if (isNaN(skill.years) || skill.years < 0) {
          errors.push({
            code: "INVALID_SKILL_YEARS",
            field: `skills[${index}].years`,
            message: "Skill years must be a non-negative number",
          });
        }
      }

      if (skill.level) {
        const validLevels = ["beginner", "intermediate", "advanced", "expert"];
        if (!validLevels.includes(skill.level)) {
          errors.push({
            code: "INVALID_SKILL_LEVEL",
            field: `skills[${index}].level`,
            message: "Skill level must be beginner, intermediate, advanced, or expert",
          });
        }
      }
    });
  }

  private validateLanguages(
    languagesList: Resume["languages"],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    if (!languagesList || languagesList.length === 0) {
      warnings.push({
        code: "LANGUAGES_MISSING",
        field: "languages",
        message: "Languages section is empty",
      });
      return;
    }

    languagesList.forEach((lang, index) => {
      if (!lang.language || lang.language.trim() === "") {
        errors.push({
          code: "LANGUAGE_NAME_REQUIRED",
          field: `languages[${index}].language`,
          message: "Language name is required",
        });
      }

      if (lang.proficiency) {
        const validProficiencies = ["basic", "intermediate", "advanced", "fluent", "native"];
        if (!validProficiencies.includes(lang.proficiency)) {
          errors.push({
            code: "INVALID_LANGUAGE_PROFICIENCY",
            field: `languages[${index}].proficiency`,
            message: "Proficiency must be basic, intermediate, advanced, fluent, or native",
          });
        }
      }
    });
  }

  private validateProjects(projectsList: Resume["projects"], errors: ValidationError[]): void {
    if (!projectsList) return;

    projectsList.forEach((proj, index) => {
      if (proj.url && !isValidUrl(proj.url)) {
        errors.push({
          code: "INVALID_URL",
          field: `projects[${index}].url`,
          message: "Project URL is invalid",
        });
      }

      this.validateProjectDates(proj, index, errors);
    });
  }

  private validateProjectDates(
    proj: Resume["projects"][0],
    index: number,
    errors: ValidationError[]
  ): void {
    if (proj.startDate) {
      if (!isValidDate(proj.startDate)) {
        errors.push({
          code: "INVALID_DATE",
          field: `projects[${index}].startDate`,
          message: "Project start date format is invalid",
        });
        return;
      }

      if (proj.endDate) {
        if (!isValidDate(proj.endDate)) {
          errors.push({
            code: "INVALID_DATE",
            field: `projects[${index}].endDate`,
            message: "Project end date format is invalid",
          });
          return;
        }

        const start = parseDate(proj.startDate);
        const end = parseDate(proj.endDate);
        if (end < start) {
          errors.push({
            code: "INVALID_DATE_RANGE",
            field: `projects[${index}].endDate`,
            message: "Project end date must be after or equal to start date",
          });
        }
      }
    }
  }

  private validateCertifications(
    certificationsList: Resume["certifications"],
    errors: ValidationError[]
  ): void {
    if (!certificationsList) return;

    certificationsList.forEach((cert, index) => {
      if (cert.credentialUrl && !isValidUrl(cert.credentialUrl)) {
        errors.push({
          code: "INVALID_URL",
          field: `certifications[${index}].credentialUrl`,
          message: "Certification credential URL is invalid",
        });
      }
    });
  }
}
