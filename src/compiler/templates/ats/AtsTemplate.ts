import { Resume } from "../../../models/resume";
import { Template } from "../Template";

export class AtsTemplate implements Template {
  render(resume: Resume): string {
    let html =
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Resume</title>\n</head>\n<body>\n<main>\n';

    html += this.renderHeader(resume.header);
    html += this.renderSummary(resume.summary);
    html += this.renderExperience(resume.experience);
    html += this.renderEducation(resume.education);
    html += this.renderSkills(resume.skills);
    html += this.renderLanguages(resume.languages);
    html += this.renderProjects(resume.projects);
    html += this.renderCertifications(resume.certifications);

    html += "</main>\n</body>\n</html>";
    return html;
  }

  private renderHeader(header: {
    name: string;
    email: string;
    phone?: string;
    location?: string;
    LinkedIn?: string;
    GitHub?: string;
    website?: string;
  }): string {
    let html = `  <header>\n    <h1>${this.escapeHtml(header.name)}</h1>\n`;
    const contactInfo: string[] = [];

    if (header.email) {
      contactInfo.push(`Email: ${this.escapeHtml(header.email)}`);
    }
    if (header.phone) {
      contactInfo.push(`Phone: ${this.escapeHtml(header.phone)}`);
    }
    if (header.location) {
      contactInfo.push(`Location: ${this.escapeHtml(header.location)}`);
    }
    if (header.website) {
      contactInfo.push(`Website: ${this.escapeHtml(header.website)}`);
    }
    if (header.LinkedIn) {
      contactInfo.push(`LinkedIn: ${this.escapeHtml(header.LinkedIn)}`);
    }
    if (header.GitHub) {
      contactInfo.push(`GitHub: ${this.escapeHtml(header.GitHub)}`);
    }

    if (contactInfo.length > 0) {
      html += `    <p>${contactInfo.join(" | ")}</p>\n`;
    }

    html += "  </header>\n";
    return html;
  }

  private renderSummary(summary?: { content: string }): string {
    if (!summary || !summary.content) return "";
    let html = "  <section>\n    <h2>Summary</h2>\n";
    html += `    <p>${this.escapeHtml(summary.content)}</p>\n`;
    html += "  </section>\n";
    return html;
  }

  private renderExperience(
    experienceList: Array<{
      company: string;
      position: string;
      startDate: string;
      endDate?: string;
      location?: string;
      summary?: string;
      highlights?: string[];
    }>
  ): string {
    if (!experienceList || experienceList.length === 0) return "";
    let html = "  <section>\n    <h2>Experience</h2>\n";

    experienceList.forEach(exp => {
      if (exp.company || exp.position) {
        const title = [exp.position, exp.company].filter(Boolean).map(v => this.escapeHtml(v));
        html += `    <h3>${title.join(" — ")}</h3>\n`;
      }

      if (exp.startDate || exp.endDate) {
        html += "    <p>";
        if (exp.startDate) {
          html += this.escapeHtml(exp.startDate);
        }
        html += " – ";
        html += exp.endDate ? this.escapeHtml(exp.endDate) : "Present";
        html += "</p>\n";
      }

      if (exp.location) {
        html += `    <p>${this.escapeHtml(exp.location)}</p>\n`;
      }
      if (exp.summary) {
        html += `    <p>${this.escapeHtml(exp.summary)}</p>\n`;
      }

      if (exp.highlights && exp.highlights.length > 0) {
        html += "    <ul>\n";
        exp.highlights.forEach(highlight => {
          html += `      <li>${this.escapeHtml(highlight)}</li>\n`;
        });
        html += "    </ul>\n";
      }
    });

    html += "  </section>\n";
    return html;
  }

  private renderEducation(
    educationList: Array<{
      institution: string;
      degree: string;
      fieldOfStudy?: string;
      startDate: string;
      endDate?: string;
      location?: string;
      gpa?: string | number;
    }>
  ): string {
    if (!educationList || educationList.length === 0) return "";
    let html = "  <section>\n    <h2>Education</h2>\n";

    educationList.forEach(edu => {
      if (edu.institution || edu.degree) {
        const title = [edu.degree, edu.institution].filter(Boolean).map(v => this.escapeHtml(v));
        html += `    <h3>${title.join(" — ")}</h3>\n`;
      }

      if (edu.fieldOfStudy) {
        html += `    <p>${this.escapeHtml(edu.fieldOfStudy)}</p>\n`;
      }

      if (edu.startDate || edu.endDate) {
        html += "    <p>";
        if (edu.startDate) {
          html += this.escapeHtml(edu.startDate);
        }
        html += " – ";
        html += edu.endDate ? this.escapeHtml(edu.endDate) : "Present";
        html += "</p>\n";
      }

      if (edu.location) {
        html += `    <p>${this.escapeHtml(edu.location)}</p>\n`;
      }
      if (edu.gpa !== undefined && edu.gpa !== null) {
        html += `    <p>GPA: ${this.escapeHtml(String(edu.gpa))}</p>\n`;
      }
    });

    html += "  </section>\n";
    return html;
  }

  private renderSkills(
    skillsList: Array<{
      name: string;
      level?: "beginner" | "intermediate" | "advanced" | "expert";
      years?: number;
    }>
  ): string {
    if (!skillsList || skillsList.length === 0) return "";
    let html = "  <section>\n    <h2>Skills</h2>\n    <ul>\n";

    skillsList.forEach(skill => {
      const details: string[] = [];
      if (skill.level) {
        details.push(skill.level);
      }
      if (skill.years !== undefined) {
        details.push(`${skill.years} year${skill.years === 1 ? "" : "s"}`);
      }
      const detailsStr = details.length > 0 ? ` (${details.join(", ")})` : "";
      html += `      <li>${this.escapeHtml(skill.name)}${this.escapeHtml(detailsStr)}</li>\n`;
    });

    html += "    </ul>\n  </section>\n";
    return html;
  }

  private renderLanguages(
    languagesList: Array<{
      language: string;
      proficiency: "basic" | "intermediate" | "advanced" | "fluent" | "native";
    }>
  ): string {
    if (!languagesList || languagesList.length === 0) return "";
    let html = "  <section>\n    <h2>Languages</h2>\n    <ul>\n";

    languagesList.forEach(lang => {
      html += `      <li>${this.escapeHtml(lang.language)} (${this.escapeHtml(lang.proficiency)})</li>\n`;
    });

    html += "    </ul>\n  </section>\n";
    return html;
  }

  private renderProjects(
    projectsList: Array<{
      name: string;
      description?: string;
      url?: string;
      startDate?: string;
      endDate?: string;
      technologies?: string[];
      highlights?: string[];
    }>
  ): string {
    if (!projectsList || projectsList.length === 0) return "";
    let html = "  <section>\n    <h2>Projects</h2>\n";

    projectsList.forEach(proj => {
      if (proj.name) {
        html += `    <h3>${this.escapeHtml(proj.name)}</h3>\n`;
      }
      if (proj.description) {
        html += `    <p>${this.escapeHtml(proj.description)}</p>\n`;
      }
      if (proj.url) {
        html += `    <p>${this.escapeHtml(proj.url)}</p>\n`;
      }

      if (proj.startDate || proj.endDate) {
        html += "    <p>";
        if (proj.startDate) {
          html += this.escapeHtml(proj.startDate);
        }
        html += " – ";
        html += proj.endDate ? this.escapeHtml(proj.endDate) : "Present";
        html += "</p>\n";
      }

      if (proj.technologies && proj.technologies.length > 0) {
        html += `    <p>Technologies: ${proj.technologies.map(t => this.escapeHtml(t)).join(", ")}</p>\n`;
      }

      if (proj.highlights && proj.highlights.length > 0) {
        html += "    <ul>\n";
        proj.highlights.forEach(highlight => {
          html += `      <li>${this.escapeHtml(highlight)}</li>\n`;
        });
        html += "    </ul>\n";
      }
    });

    html += "  </section>\n";
    return html;
  }

  private renderCertifications(
    certificationsList: Array<{
      name: string;
      issuingOrganization: string;
      dateObtained?: string;
      expirationDate?: string;
      credentialId?: string;
      credentialUrl?: string;
    }>
  ): string {
    if (!certificationsList || certificationsList.length === 0) return "";
    let html = "  <section>\n    <h2>Certifications</h2>\n";

    certificationsList.forEach(cert => {
      if (cert.name || cert.issuingOrganization) {
        const title = [cert.name, cert.issuingOrganization]
          .filter(Boolean)
          .map(v => this.escapeHtml(v));
        html += `    <h3>${title.join(" — ")}</h3>\n`;
      }

      if (cert.dateObtained || cert.expirationDate) {
        html += "    <p>";
        if (cert.dateObtained) {
          html += `Issued: ${this.escapeHtml(cert.dateObtained)}`;
        }
        if (cert.expirationDate) {
          if (cert.dateObtained) {
            html += " | ";
          }
          html += `Expires: ${this.escapeHtml(cert.expirationDate)}`;
        }
        html += "</p>\n";
      }

      if (cert.credentialId) {
        html += `    <p>Credential ID: ${this.escapeHtml(cert.credentialId)}</p>\n`;
      }
      if (cert.credentialUrl) {
        html += `    <p>${this.escapeHtml(cert.credentialUrl)}</p>\n`;
      }
    });

    html += "  </section>\n";
    return html;
  }

  private escapeHtml(text: string): string {
    if (!text) return "";
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}
