import { parseMarkdown } from "./parser/markdownParser";
import { validateResume } from "./validator/resumeValidator";
import { Resume } from "../models/resume";
import { ResumeParseError, ResumeValidationError } from "../errors/index";

/**
 * Compiles a markdown resume string into a validated Resume object.
 * @param markdown - The markdown source of the resume
 * @returns A validated Resume object
 * @throws ResumeParseError if parsing fails
 * @throws ResumeValidationError if validation fails
 */
export function compile(markdown: string): Resume {
  try {
    const resume = parseMarkdown(markdown);
    return validateResume(resume);
  } catch (error) {
    if (error instanceof Error) {
      // If it's already a known resume error, rethrow
      if (
        error.name === "ResumeParseError" ||
        error.name === "ResumeValidationError" ||
        error.name === "MissingSectionError" ||
        error.name === "InvalidMarkdownError" ||
        error.name === "InvalidEmailError" ||
        error.name === "InvalidUrlError" ||
        error.name === "InvalidDateError" ||
        error.name === "DuplicateSkillError" ||
        error.name === "InvalidProjectError"
      ) {
        throw error;
      }
      // Otherwise wrap as a parse error
      throw new ResumeParseError(`Failed to parse resume: ${error.message}`);
    }
    throw new ResumeParseError("Unknown error during compilation");
  }
}
