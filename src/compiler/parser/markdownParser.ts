import { Resume } from "../../models/resume";

export function parseMarkdown(markdown: string): Resume {
  // Step 1: Extract front matter
  let data: Record<string, any> = {};
  let content = markdown;
  const lines = markdown.split("\n");
  if (lines.length >= 3 && lines[0].trim() === "---") {
    let endIndex = -1;
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === "---") {
        endIndex = i;
        break;
      }
    }
    if (endIndex !== -1) {
      const yamlLines = lines.slice(1, endIndex);
      content = lines.slice(endIndex + 1).join("\n");
      // Parse simple YAML: key: value
      const obj: Record<string, any> = {};
      for (const line of yamlLines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const match = trimmed.match(/^([^:]+):\s*(.*)/);
        if (match) {
          const key = match[1].trim();
          let value = match[2].trim();
          // Remove surrounding quotes
          if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
          ) {
            value = value.slice(1, -1);
          }
          obj[key] = value;
        }
      }
      data = obj;
    }
  }

  // Step 2: Normalize front matter to header
  const header = {
    name: data.name ?? "",
    email: data.email ?? "",
    phone: data.phone ?? undefined,
    location: data.location ?? undefined,
    LinkedIn: data.linkedin ?? undefined,
    GitHub: data.github ?? undefined,
    website: data.website ?? undefined,
  };

  // Step 3: Determine summary
  let summary: { content: string } | undefined = undefined;
  if (data.summary !== undefined) {
    summary = { content: String(data.summary) };
  }

  // Step 4: Split content into sections by headings (# or ##)
  const contentLines = content.split("\n");
  const sections: { [title: string]: string[] } = {};
  let currentSection: string | null = null;

  for (const line of contentLines) {
    const headingMatch = line.match(/^\s*(#{1,2})\s+(.+)/);
    if (headingMatch) {
      const title = headingMatch[2].trim().toLowerCase();
      currentSection = title;
      sections[currentSection] = [];
    } else if (currentSection !== null) {
      sections[currentSection].push(line);
    }
  }

  // Step 5: Parse each section
  let experience: any[] = [];
  let education: any[] = [];
  let skills: any[] = [];
  let languages: any[] = [];
  let projects: any[] = [];
  let certifications: any[] = [];

  // Helper to parse a section's content into items
  function parseSectionIntoItems(sectionLines: string[]): string[] {
    const items: string[] = [];
    let currentItemLines: string[] | null = null;

    for (const line of sectionLines) {
      if (/^\s*-\s/.test(line)) {
        if (currentItemLines !== null) {
          items.push(currentItemLines.join("\n"));
        }
        currentItemLines = [line.replace(/^\s*-\s*/, "")];
      } else if (currentItemLines !== null) {
        currentItemLines.push(line);
      }
    }
    if (currentItemLines !== null) {
      items.push(currentItemLines.join("\n"));
    }
    return items;
  }

  // Helper to parse field lines in an item
  function parseItemFields(itemText: string): Record<string, string> {
    const fields: Record<string, string> = {};
    const lines = itemText.split("\n");
    for (const line of lines) {
      const match = line.match(/^\s*\*\*(.*?)\*\*:\s*(.*)/);
      if (match) {
        const key = match[1].trim();
        let value = match[2].trim();
        // Remove surrounding quotes if present
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        fields[key] = value;
      }
    }
    return fields;
  }

  // Parse experience section
  if (sections.experience) {
    const experienceItems = parseSectionIntoItems(sections.experience);
    for (const itemText of experienceItems) {
      const fields = parseItemFields(itemText);
      experience.push({
        company: fields["Company"] ?? "",
        position: fields["Position"] ?? "",
        startDate: fields["Start Date"] ?? undefined,
        endDate: fields["End Date"] ?? undefined,
      });
    }
  }

  // Parse education section
  if (sections.education) {
    const educationItems = parseSectionIntoItems(sections.education);
    for (const itemText of educationItems) {
      const fields = parseItemFields(itemText);
      education.push({
        institution: fields["Institution"] ?? "",
        degree: fields["Degree"] ?? "",
        startDate: fields["Start Date"] ?? undefined,
        endDate: fields["End Date"] ?? undefined,
      });
    }
  }

  // Parse skills section
  if (sections.skills) {
    const skillItems = parseSectionIntoItems(sections.skills);
    for (const itemText of skillItems) {
      const fields = parseItemFields(itemText);
      const skillName = fields["Skill"] ?? "";
      const level = fields["Level"]?.toLowerCase();
      const years = fields["Years"] ? parseFloat(fields["Years"]) : undefined;
      // Validate level
      let validLevel: "beginner" | "intermediate" | "advanced" | "expert" | undefined;
      if (level && ["beginner", "intermediate", "advanced", "expert"].includes(level)) {
        validLevel = level as any;
      }
      skills.push({
        name: skillName,
        level: validLevel,
        years: Number.isNaN(years) ? undefined : years,
      });
    }
  }

  // Parse languages section
  if (sections.languages) {
    const languageItems = parseSectionIntoItems(sections.languages);
    for (const itemText of languageItems) {
      const fields = parseItemFields(itemText);
      const language = fields["Language"] ?? "";
      const proficiency = fields["Proficiency"]?.toLowerCase();
      let validProficiency: "basic" | "intermediate" | "advanced" | "fluent" | "native" | undefined;
      if (
        proficiency &&
        ["basic", "intermediate", "advanced", "fluent", "native"].includes(proficiency)
      ) {
        validProficiency = proficiency as any;
      }
      languages.push({
        language,
        proficiency: validProficiency ?? "basic",
      });
    }
  }

  // Parse projects section
  if (sections.projects) {
    const projectItems = parseSectionIntoItems(sections.projects);
    for (const itemText of projectItems) {
      const fields = parseItemFields(itemText);
      const name = fields["Name"] ?? "";
      const description = fields["Description"] ?? undefined;
      const url = fields["URL"] ?? undefined;
      const startDate = fields["Start Date"] ?? undefined;
      const endDate = fields["End Date"] ?? undefined;
      // Technologies: might be comma or semicolon separated
      const techStr = fields["Technologies"] ?? "";
      const technologies = techStr
        .split(/[,;]/)
        .map(t => t.trim())
        .filter(t => t.length > 0);
      projects.push({
        name,
        description,
        url,
        startDate,
        endDate,
        technologies,
      });
    }
  }

  // Parse certifications section
  if (sections.certifications) {
    const certItems = parseSectionIntoItems(sections.certifications);
    for (const itemText of certItems) {
      const fields = parseItemFields(itemText);
      certifications.push({
        name: fields["Name"] ?? "",
        issuingOrganization: fields["Issuing Organization"] ?? "",
        dateObtained: fields["Date Obtained"] ?? undefined,
        expirationDate: fields["Expiration Date"] ?? undefined,
        credentialId: fields["Credential ID"] ?? undefined,
        credentialUrl: fields["Credential URL"] ?? undefined,
      });
    }
  }

  // If summary not found in front matter, look for a "Summary" section
  if (!summary && sections.summary) {
    summary = { content: sections.summary.join("\n").trim() };
  }

  // Construct and return the resume object
  return {
    header,
    summary,
    experience,
    education,
    skills,
    languages,
    projects,
    certifications,
  };
}
