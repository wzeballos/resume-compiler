import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ProfileFactory } from "../src/compiler/profiles/ProfileFactory";
import { ATSProfile } from "../src/compiler/profiles/ats";
import { AIProfile } from "../src/compiler/profiles/ai";
import { UnknownProfileException } from "../src/errors/UnknownProfileException";
import { ResumeCompiler } from "../src/compiler/ResumeCompiler";
import { runCompile, program } from "../src/cli/index";

describe("ProfileFactory", () => {
  it('returns an ATSProfile for "ats"', () => {
    expect(ProfileFactory.create("ats")).toBeInstanceOf(ATSProfile);
  });

  it('returns an AIProfile for "ai"', () => {
    expect(ProfileFactory.create("ai")).toBeInstanceOf(AIProfile);
  });

  it("throws UnknownProfileException for an unknown profile name", () => {
    expect(() => ProfileFactory.create("nonexistent")).toThrow(UnknownProfileException);
  });
});

describe("ATSProfile", () => {
  it("returns the resume unchanged", () => {
    const resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    expect(new ATSProfile().optimize(resume)).toBe(resume);
  });
});

describe("AIProfile", () => {
  it("returns the resume unchanged", () => {
    const resume = {
      header: { name: "John Doe", email: "john@example.com" },
      experience: [],
      education: [],
      skills: [],
      languages: [],
      projects: [],
      certifications: [],
    };

    expect(new AIProfile().optimize(resume)).toBe(resume);
  });
});

describe("ResumeCompiler with profiles", () => {
  it('uses the "ats" profile by default', () => {
    const createSpy = vi.spyOn(ProfileFactory, "create");

    new ResumeCompiler();

    expect(createSpy).toHaveBeenCalledWith("ats");
  });

  it("uses the profile name passed to its constructor", () => {
    const createSpy = vi.spyOn(ProfileFactory, "create");

    new ResumeCompiler("modern", "ai");

    expect(createSpy).toHaveBeenCalledWith("ai");
  });

  it("throws UnknownProfileException for an unknown profile name", () => {
    expect(() => new ResumeCompiler("modern", "nonexistent")).toThrow(UnknownProfileException);
  });
});

describe("CLI --profile", () => {
  let dir: string;
  const validMarkdown = `---
name: John Doe
email: john@example.com
---

# Summary

Experienced software engineer.
`;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "resume-cli-profile-"));
    process.exitCode = undefined;
    vi.restoreAllMocks();
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
    process.exitCode = undefined;
  });

  it("registers a --profile option on the compile command", () => {
    const compileCommand = program.commands.find(command => command.name() === "compile");

    const profileOption = compileCommand?.options.find(option =>
      option.long ? option.long === "--profile" : false
    );

    expect(profileOption).toBeDefined();
  });

  it("compiles successfully when --profile ai is given", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, validMarkdown, "utf-8");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

    runCompile(file, { profile: "ai" });

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy.mock.calls[0][0]).toContain("<h1>John Doe</h1>");
  });

  it("shows a friendly message when the profile does not exist", () => {
    const file = join(dir, "resume.md");
    writeFileSync(file, validMarkdown, "utf-8");
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    runCompile(file, { profile: "nonexistent" });

    expect(process.exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalled();
  });
});
