import { Resume } from "../../../models/resume";
import { Template } from "../Template";

export class ModernTemplate implements Template {
  render(resume: Resume): string {
    let html =
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Resume</title>\n</head>\n<body>\n';

    // Header
    html += this.renderHeader(resume.header);

    // Summary
    html += this.renderSummary(resume.summary);

    // Experience
    html += this.renderExperience(resume.experience);

    // Education
    html += this.renderEducation(resume.education);

    // Skills
    html += this.renderSkills(resume.skills);

    // Languages
    html += this.renderLanguages(resume.languages);

    // Projects
    html += this.renderProjects(resume.projects);

    // Certifications
    html += this.renderCertifications(resume.certifications);

    html += "</body>\n</html>";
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
    let html = `  <h1>${this.escapeHtml(header.name)}</h1>\n`;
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
      contactInfo.push(
        `Website: <a href="${this.escapeHtml(header.website)}">${this.escapeHtml(header.website)}</a>`
      );
    }
    if (header.LinkedIn) {
      contactInfo.push(
        `LinkedIn: <a href="${this.escapeHtml(header.LinkedIn)}">${this.escapeHtml(header.LinkedIn)}</a>`
      );
    }
    if (header.GitHub) {
      contactInfo.push(
        `GitHub: <a href="${this.escapeHtml(header.GitHub)}">${this.escapeHtml(header.GitHub)}</a>`
      );
    }

    if (contactInfo.length > 0) {
      html += `  <p>${contactInfo.join(" | ")}</p>\n`;
    }

    return html;
  }

  private renderSummary(summary?: { content: string }): string {
    if (!summary || !summary.content) return "";
    let html = "  <h2>Summary</h2>\n";
    html += `  <p>${this.escapeHtml(summary.content)}</p>\n`;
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
    let html = "  <h2>Experience</h2>\n";

    experienceList.forEach(exp => {
      if (exp.company || exp.position) {
        if (exp.company) {
          html += `  <h3>${this.escapeHtml(exp.company)}</h3>\n`;
        }
        if (exp.position) {
          html += `  <h4>${this.escapeHtml(exp.position)}</h4>\n`;
        }
      }

      if (exp.startDate || exp.endDate) {
        html += "  <p>";
        if (exp.startDate) {
          html += this.escapeHtml(exp.startDate);
        }
        html += " – ";
        if (exp.endDate) {
          html += this.escapeHtml(exp.endDate);
        } else {
          html += "Present";
        }
        html += "</p>\n";
      }

      if (exp.location) {
        html += `  <p>${this.escapeHtml(exp.location)}</p>\n`;
      }
      if (exp.summary) {
        html += `  <p>${this.escapeHtml(exp.summary)}</p>\n`;
      }

      if (exp.highlights && exp.highlights.length > 0) {
        html += "  <ul>\n";
        exp.highlights.forEach(highlight => {
          html += `    <li>${this.escapeHtml(highlight)}</li>\n`;
        });
        html += "  </ul>\n";
      }
    });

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
    let html = "  <h2>Education</h2>\n";

    educationList.forEach(edu => {
      if (edu.institution || edu.degree) {
        if (edu.institution) {
          html += `  <h3>${this.escapeHtml(edu.institution)}</h3>\n`;
        }
        if (edu.degree) {
          html += `  <h4>${this.escapeHtml(edu.degree)}</h4>\n`;
        }
      }

      if (edu.fieldOfStudy) {
        html += `  <p>${this.escapeHtml(edu.fieldOfStudy)}</p>\n`;
      }

      if (edu.startDate || edu.endDate) {
        html += "  <p>";
        if (edu.startDate) {
          html += this.escapeHtml(edu.startDate);
        }
        html += " – ";
        if (edu.endDate) {
          html += this.escapeHtml(edu.endDate);
        } else {
          html += "Present";
        }
        html += "</p>\n";
      }

      if (edu.location) {
        html += `  <p>${this.escapeHtml(edu.location)}</p>\n`;
      }
      if (edu.gpa !== undefined && edu.gpa !== null) {
        html += `  <p>GPA: ${this.escapeHtml(String(edu.gpa))}</p>\n`;
      }
    });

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
    let html = "  <h2>Skills</h2>\n  <ul>\n";

    skillsList.forEach(skill => {
      const details: string[] = [];
      if (skill.level) {
        details.push(skill.level);
      }
      if (skill.years !== undefined) {
        details.push(`${skill.years} year${skill.years === 1 ? "" : "s"}`);
      }
      const detailsStr = details.length > 0 ? ` (${details.join(", ")})` : "";
      html += `    <li>${this.escapeHtml(skill.name)}${this.escapeHtml(detailsStr)}</li>\n`;
    });

    html += "  </ul>\n";
    return html;
  }

  private renderLanguages(
    languagesList: Array<{
      language: string;
      proficiency: "basic" | "intermediate" | "advanced" | "fluent" | "native";
    }>
  ): string {
    if (!languagesList || languagesList.length === 0) return "";
    let html = "  <h2>Languages</h2>\n  <ul>\n";

    languagesList.forEach(lang => {
      html += `    <li>${this.escapeHtml(lang.language)} (${this.escapeHtml(lang.proficiency)})</li>\n`;
    });

    html += "  </ul>\n";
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
    let html = "  <h2>Projects</h2>\n";

    projectsList.forEach(proj => {
      if (proj.name) {
        html += `  <h3>${this.escapeHtml(proj.name)}</h3>\n`;
      }
      if (proj.description) {
        html += `  <p>${this.escapeHtml(proj.description)}</p>\n`;
      }
      if (proj.url) {
        html += `  <p><a href="${this.escapeHtml(proj.url)}">${this.escapeHtml(proj.url)}</a></p>\n`;
      }

      if (proj.startDate || proj.endDate) {
        html += "  <p>";
        if (proj.startDate) {
          html += this.escapeHtml(proj.startDate);
        }
        html += " – ";
        if (proj.endDate) {
          html += this.escapeHtml(proj.endDate);
        } else {
          html += "Present";
        }
        html += "</p>\n";
      }

      if (proj.technologies && proj.technologies.length > 0) {
        html += `  <p>Technologies: ${proj.technologies.map(t => this.escapeHtml(t)).join(", ")}</p>\n`;
      }

      if (proj.highlights && proj.highlights.length > 0) {
        html += "  <ul>\n";
        proj.highlights.forEach(highlight => {
          html += `    <li>${this.escapeHtml(highlight)}</li>\n`;
        });
        html += "  </ul>\n";
      }
    });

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
    let html = "  <h2>Certifications</h2>\n";

    certificationsList.forEach(cert => {
      if (cert.name) {
        html += `  <h3>${this.escapeHtml(cert.name)}</h3>\n`;
      }
      if (cert.issuingOrganization) {
        html += `  <h4>${this.escapeHtml(cert.issuingOrganization)}</h4>\n`;
      }

      if (cert.dateObtained || cert.expirationDate) {
        html += "  <p>";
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
        html += `  <p>Credential ID: ${this.escapeHtml(cert.credentialId)}</p>\n`;
      }
      if (cert.credentialUrl) {
        html += `  <p><a href="${this.escapeHtml(cert.credentialUrl)}">${this.escapeHtml(cert.credentialUrl)}</a></p>\n`;
      }
    });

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
