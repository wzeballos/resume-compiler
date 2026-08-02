import { ValidationResult } from "../validator/ValidationResult";

export class ValidationException extends Error {
  readonly validationResult: ValidationResult;

  constructor(validationResult: ValidationResult) {
    super("Resume validation failed");
    this.name = "ValidationException";
    this.validationResult = validationResult;
  }
}
