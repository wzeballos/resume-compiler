import { Resume } from "../../../models/resume";
import { OptimizationProfile } from "../OptimizationProfile";

export class ATSProfile implements OptimizationProfile {
  optimize(resume: Resume): Resume {
    return resume;
  }
}
