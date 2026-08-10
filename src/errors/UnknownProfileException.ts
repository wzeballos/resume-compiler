export class UnknownProfileException extends Error {
  readonly profileName: string;

  constructor(profileName: string) {
    super(`Unknown profile: ${profileName}`);
    this.name = "UnknownProfileException";
    this.profileName = profileName;
  }
}
