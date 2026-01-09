#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { buildCommand } from './commands/build.js';
import { inspectCommand } from './commands/inspect.js';
import { initCommand } from './commands/init.js';
import { versionCommand } from './commands/version.js';

const PACKAGE_VERSION = '1.1.0';

// Create CLI program
const program = new Command();

program
  .name('strato')
  .description('CLI tool for Strato CSS framework')
  .version(PACKAGE_VERSION);

// Add commands
program.addCommand(buildCommand);
program.addCommand(inspectCommand);
program.addCommand(initCommand);
program.addCommand(versionCommand);

// Parse arguments
program.parse();

// Show help if no arguments
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
