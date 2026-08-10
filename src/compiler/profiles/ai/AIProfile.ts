import { Resume } from "../../../models/resume";
import { OptimizationProfile } from "../OptimizationProfile";

export class AIProfile implements OptimizationProfile {
  optimize(resume: Resume): Resume {
    return resume;
  }
}
