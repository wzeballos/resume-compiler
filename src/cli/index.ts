#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("career")
  .version("1.0.0")
  .description("Professional Knowledge Platform for compiling career artifacts")
  // For now, just show the required message when any command is run
  .action(() => {
    console.log("------------------------------------------------");
    console.log("Career Compiler v0.1.0");
    console.log("Architecture Ready.");
    console.log("------------------------------------------------");
  })

  // Handle case when no command is provided
  .on("--help", () => {
    console.log("Usage: career [options]");
    console.log("");
    console.log("Options:");
    console.log("  -V, --version   output the version number");
    console.log("  -h, --help      display help for command");
    console.log("");
    console.log("Examples:");
    console.log("  career          Show welcome message");
    console.log("  career --help   Display help");
  })

  .parse(process.argv);

// If no arguments provided, show the message
if (process.argv.length <= 2) {
  console.log("------------------------------------------------");
  console.log("Career Compiler v0.1.0");
  console.log("Architecture Ready.");
  console.log("------------------------------------------------");
}
