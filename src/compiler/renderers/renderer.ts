import { Resume } from "../../models/resume";

export interface Renderer {
  render(resume: Resume): string;
}
