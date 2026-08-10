#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { Command } from "commander";
import { ResumeCompiler } from "../compiler/ResumeCompiler";
import { ValidationException } from "../errors/ValidationException";
import { UnknownTemplateException } from "../errors/UnknownTemplateException";
import { UnknownProfileException } from "../errors/UnknownProfileException";

export interface CompileOptions {
  output?: string;
  template?: string;
  profile?: string;
}

export function runCompile(file: string, options: CompileOptions = {}): void {
  let markdown: string;

  try {
    markdown = readFileSync(file, "utf-8");
  } catch {
    console.error(`File not found: ${file}`);
    process.exitCode = 1;
    return;
  }

  try {
    const html = new ResumeCompiler(options.template ?? "modern", options.profile ?? "ats").compile(
      markdown
    );

    if (options.output) {
      writeFileSync(options.output, html, "utf-8");
    } else {
      console.log(html);
    }
  } catch (error) {
    if (error instanceof ValidationException) {
      console.error("Resume validation failed:");
      for (const validationError of error.validationResult.errors) {
        console.error(
          `  [${validationError.code}] ${validationError.field}: ${validationError.message}`
        );
      }
      process.exitCode = 1;
      return;
    }
    if (error instanceof UnknownTemplateException) {
      console.error(error.message);
      process.exitCode = 1;
      return;
    }
    if (error instanceof UnknownProfileException) {
      console.error(error.message);
      process.exitCode = 1;
      return;
    }
    throw error;
  }
}

export const program = new Command();

program.name("resume").description("Resume Compiler CLI").version("1.0.0");

program
  .command("compile <file>")
  .description("Compile a markdown resume into HTML")
  .option("-o, --output <file>", "Write the HTML output to a file instead of stdout")
  .option("-t, --template <name>", "Template to use when rendering the resume", "modern")
  .option("-p, --profile <name>", "Optimization profile to apply to the resume", "ats")
  .action((file: string, options: CompileOptions) => {
    runCompile(file, options);
  });

const isMainModule =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
  program.parse(process.argv);
}
