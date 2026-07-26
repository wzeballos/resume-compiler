// Base error for resume compiler
export class ResumeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ResumeError";
  }
}

// Specific error types
export class ResumeParseError extends ResumeError {
  constructor(message: string) {
    super(message);
    this.name = "ResumeParseError";
  }
}

export class ResumeValidationError extends ResumeError {
  constructor(message: string) {
    super(message);
    this.name = "ResumeValidationError";
  }
}

export class MissingSectionError extends ResumeError {
  constructor(section: string) {
    super(`Missing required section: ${section}`);
    this.name = "MissingSectionError";
  }
}

export class InvalidMarkdownError extends ResumeError {
  constructor(message: string) {
    super(message);
    this.name = "InvalidMarkdownError";
  }
}

export class InvalidEmailError extends ResumeError {
  constructor(email: string) {
    super(`Invalid email address: ${email}`);
    this.name = "InvalidEmailError";
  }
}

export class InvalidUrlError extends ResumeError {
  constructor(url: string) {
    super(`Invalid URL: ${url}`);
    this.name = "InvalidUrlError";
  }
}

export class InvalidDateError extends ResumeError {
  constructor(value: string) {
    super(`Invalid date: ${value}`);
    this.name = "InvalidDateError";
  }
}

export class DuplicateSkillError extends ResumeError {
  constructor(skill: string) {
    super(`Duplicate skill: ${skill}`);
    this.name = "DuplicateSkillError";
  }
}

export class InvalidProjectError extends ResumeError {
  constructor(message: string) {
    super(message);
    this.name = "InvalidProjectError";
  }
}
