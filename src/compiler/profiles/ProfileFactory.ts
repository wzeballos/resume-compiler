import { UnknownProfileException } from "../../errors/UnknownProfileException";
import { OptimizationProfile } from "./OptimizationProfile";
import { ATSProfile } from "./ats";
import { AIProfile } from "./ai";

export class ProfileFactory {
  static create(name: string): OptimizationProfile {
    switch (name) {
      case "ats":
        return new ATSProfile();
      case "ai":
        return new AIProfile();
      default:
        throw new UnknownProfileException(name);
    }
  }
}
