#!/usr/bin/env -S node --no-warnings=ExperimentalWarning

import { Command } from "commander";
import chalk from "chalk";
import { initCommand } from "./commands/init.js";
import { containerizeCommand } from "./commands/containerize.js";
import { checkupCommand } from "./commands/checkup.js";
import { showConfig, removeConfig } from "./commands/config.js";
import { askCommand } from "./commands/ask.js";
import pkg from "../package.json" with { type: "json" };

const program = new Command();

// --------------------------- GLOBAL ERROR HANDLING ---------------------------

process.on("unhandledRejection", (err: any) => {
  console.error(chalk.red("Unexpected Error:"), err?.message || err);
  process.exit(1);
});

// --------------------------- BASIC INFO ---------------------------

program
  .name("ezops")
  .description(
    chalk.bold.cyan(
      " EzOps — AI-Powered DevOps Automation CLI"
    )
  )
  .version(pkg.version, "-v, --version", "Show CLI version")
  .helpOption("-h, --help", "Show help information");

program.showHelpAfterError();
program.showSuggestionAfterError();

// --------------------------- CORE COMMANDS ---------------------------

program
  .command("init")
  .description("Initialize EzOps & register device")
  .action(initCommand);

program
  .command("containerize [path]")
  .description("Generate Dockerfile & optionally build image")
  .option("--build", "Build Docker image")
  .option("--tag <tag>", "Specify image tag")
  .option("--out <dir>", "Output directory for generated files")
  .option("--force", "Overwrite existing Dockerfile without prompting")
  .action(containerizeCommand);
  
program
  .command("checkup")
  .description("Run full system diagnostics")
  .action(checkupCommand);

program
  .command("ask <instruction>")
  .description("Execute natural language DevOps instruction")
  .action(askCommand);

// --------------------------- CONFIG GROUP ---------------------------

const config = program
  .command("config")
  .description("Manage configuration");

config
  .command("show")
  .description("Show current configuration")
  .action(showConfig);

config
  .command("remove")
  .description("Remove stored configuration & secrets")
  .action(removeConfig);

// --------------------------- HELP CUSTOMIZATION ---------------------------

program.configureHelp({
  sortSubcommands: true,
  subcommandTerm: (cmd) => cmd.name(),
});

program.addHelpText(
  "after",
  `

${chalk.bold("Examples:")}

  ${chalk.gray("ezops init")}
  ${chalk.gray("ezops containerize . --build")}
  ${chalk.gray("ezops ask 'containerize this project'")}
  ${chalk.gray("ezops config show")}
  ${chalk.gray("ezops checkup")}

${chalk.bold("Documentation:")}
  https://your-docs-url.com

`
);

// --------------------------- START CLI ---------------------------

program.parse(process.argv);