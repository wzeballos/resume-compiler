import { Resume } from "../../models/resume";

export interface Template {
  render(resume: Resume): string;
}
