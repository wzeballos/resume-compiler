import { Resume } from "../../models/resume";

export interface OptimizationProfile {
  optimize(resume: Resume): Resume;
}
