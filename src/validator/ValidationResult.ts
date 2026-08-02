import { ValidationError } from "./ValidationError";
import { ValidationWarning } from "./ValidationWarning";

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}
