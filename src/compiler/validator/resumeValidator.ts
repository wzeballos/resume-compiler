import { Resume } from "../../models/resume";
import { isValidEmail, isValidUrl, isValidDate, parseDate } from "../../utils/index";
import {
  ResumeValidationError,
  DuplicateSkillError,
  InvalidEmailError,
  InvalidUrlError,
  InvalidDateError,
  MissingSectionError,
} from "../../errors/index";

/**
 * Validates a resume object according to business rules.
 * Returns the same resume object if valid.
 * Throws a ResumeValidationError (or subclass) if validation fails.
 */
export function validateResume(resume: Resume): Resume {
  // Header validation
  if (!resume.header.name || resume.header.name.trim() === "") {
    throw new ResumeValidationError("Name is required");
  }
  if (!resume.header.email || !isValidEmail(resume.header.email)) {
    throw new InvalidEmailError(resume.header.email ?? "");
  }
  // Optional fields: phone, location, LinkedIn, GitHub, website (if present must be URL)
  if (resume.header.LinkedIn !== undefined && !isValidUrl(resume.header.LinkedIn)) {
    throw new InvalidUrlError(resume.header.LinkedIn);
  }
  if (resume.header.GitHub !== undefined && !isValidUrl(resume.header.GitHub)) {
    throw new InvalidUrlError(resume.header.GitHub);
  }
  if (resume.header.website !== undefined && !isValidUrl(resume.header.website)) {
    throw new InvalidUrlError(resume.header.website);
  }

  // Summary is optional; if present, content should be string
  if (resume.summary !== undefined) {
    if (typeof resume.summary.content !== "string") {
      throw new ResumeValidationError("Summary content must be a string");
    }
  }

  // Experience validation
  for (const exp of resume.experience) {
    if (!exp.company || exp.company.trim() === "") {
      throw new ResumeValidationError("Experience company is required");
    }
    if (!exp.position || exp.position.trim() === "") {
      throw new ResumeValidationError("Experience position is required");
    }
    if (!exp.startDate || !isValidDate(exp.startDate)) {
      throw new InvalidDateError(exp.startDate ?? "");
    }
    if (exp.endDate !== undefined && !isValidDate(exp.endDate)) {
      throw new InvalidDateError(exp.endDate ?? "");
    }
    if (exp.endDate !== undefined && exp.startDate !== undefined) {
      const start = new Date(exp.startDate);
      const end = new Date(exp.endDate);
      if (end < start) {
        throw new ResumeValidationError("Experience end date must be after start date");
      }
    }
    // location optional
    // summary optional
    // hints optional array of strings
  }

  // Education validation
  for (const edu of resume.education) {
    if (!edu.institution || edu.institution.trim() === "") {
      throw new ResumeValidationError("Education institution is required");
    }
    if (!edu.degree || edu.degree.trim() === "") {
      throw new ResumeValidationError("Education degree is required");
    }
    if (!edu.startDate || !isValidDate(edu.startDate)) {
      throw new InvalidDateError(edu.startDate ?? "");
    }
    if (edu.endDate !== undefined && !isValidDate(edu.endDate)) {
      throw new InvalidDateError(edu.endDate ?? "");
    }
    if (edu.endDate !== undefined && edu.startDate !== undefined) {
      const start = new Date(edu.startDate);
      const end = new Date(edu.endDate);
      if (end < start) {
        throw new ResumeValidationError("Education end date must be after start date");
      }
    }
    // gpa optional (string or number)
    // fieldOfStudy optional
    // location optional
  }

  // Skills validation - check duplicates and valid values
  const skillNames = new Set<string>();
  for (const skill of resume.skills) {
    if (!skill.name || skill.name.trim() === "") {
      throw new ResumeValidationError("Skill name is required");
    }
    const normalized = skill.name.toLowerCase().trim();
    if (skillNames.has(normalized)) {
      throw new DuplicateSkillError(skill.name);
    }
    skillNames.add(normalized);
    if (skill.level !== undefined) {
      const allowed = ["beginner", "intermediate", "advanced", "expert"];
      if (!allowed.includes(skill.level)) {
        throw new ResumeValidationError(`Invalid skill level: ${skill.level}`);
      }
    }
    if (skill.years !== undefined) {
      const num = Number(skill.years);
      if (isNaN(num) || num < 0) {
        throw new ResumeValidationError("Skill years must be a non-negative number");
      }
    }
  }

  // Languages validation
  for (const lang of resume.languages) {
    if (!lang.language || lang.language.trim() === "") {
      throw new ResumeValidationError("Language name is required");
    }
    const allowed = ["basic", "intermediate", "advanced", "fluent", "native"];
    if (!allowed.includes(lang.proficiency)) {
      throw new ResumeValidationError(`Invalid language proficiency: ${lang.proficiency}`);
    }
  }

  // Projects validation
  for (const proj of resume.projects) {
    if (!proj.name || proj.name.trim() === "") {
      throw new ResumeValidationError("Project name is required");
    }
    if (proj.url !== undefined && !isValidUrl(proj.url)) {
      throw new InvalidUrlError(proj.url);
    }
    if (proj.startDate !== undefined && !isValidDate(proj.startDate)) {
      throw new InvalidDateError(proj.startDate);
    }
    if (proj.endDate !== undefined && !isValidDate(proj.endDate)) {
      throw new InvalidDateError(proj.endDate);
    }
    if (proj.endDate !== undefined && proj.startDate !== undefined) {
      const start = new Date(proj.startDate);
      const end = new Date(proj.endDate);
      if (end < start) {
        throw new ResumeValidationError("Project end date must be after start date");
      }
    }
    // technologies optional array of strings
    // highlights optional array of strings
  }

  // Certifications validation
  for (const cert of resume.certifications) {
    if (!cert.name || cert.name.trim() === "") {
      throw new ResumeValidationError("Certification name is required");
    }
    if (!cert.issuingOrganization || cert.issuingOrganization.trim() === "") {
      throw new ResumeValidationError("Issuing organization is required");
    }
    if (cert.dateObtained !== undefined && !isValidDate(cert.dateObtained)) {
      throw new InvalidDateError(cert.dateObtained ?? "");
    }
    if (cert.expirationDate !== undefined && !isValidDate(cert.expirationDate)) {
      throw new InvalidDateError(cert.expirationDate ?? "");
    }
    if (cert.expirationDate !== undefined && cert.dateObtained !== undefined) {
      const obtained = new Date(cert.dateObtained);
      const expires = new Date(cert.expirationDate);
      if (expires < obtained) {
        throw new ResumeValidationError("Certification expiration date must be after issue date");
      }
    }
    // credentialId optional
    // credentialUrl optional, validate if present
    if (cert.credentialUrl !== undefined && !isValidUrl(cert.credentialUrl)) {
      throw new InvalidUrlError(cert.credentialUrl);
    }
  }

  return resume;
}
