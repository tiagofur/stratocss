import path from 'node:path';
import fs from 'node:fs/promises';
import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createGenerator } from '@strato-css/core';

export const buildCommand = new Command('build')
  .description('Compile CSS from your source files')
  .option('-c, --config <path>', 'Path to config file', 'strato.config.js')
  .option('-o, --output <path>', 'Output CSS file path', 'strato.css')
  .option('-w, --watch', 'Watch mode for development', false)
  .option('-m, --minify', 'Minify output CSS', false)
  .option('--include <patterns...>', 'File patterns to include', ['src/**/*.{html,js,ts,jsx,tsx,vue,svelte}'])
  .option('--exclude <patterns...>', 'File patterns to exclude', ['node_modules', 'dist', 'build'])
  .action(async (options) => {
    const spinner = ora('Building CSS').start();

    try {
      // Load config file
      let config = {};
      const configPath = path.resolve(options.config);

      try {
        const configModule = await import(configPath);
        config = configModule.default || configModule;
      } catch (error) {
        spinner.warn(`No config file found at ${configPath}, using defaults`);
      }

      // Create generator
      const generator = createGenerator(config);

      // Generate CSS
      spinner.text = 'Generating CSS from source files...';
      const result = await generator.generateFromFiles(options.include, options.exclude);

      if (!result.css) {
        spinner.fail('No CSS generated');
        process.exit(1);
      }

      // Write output file
      spinner.text = 'Writing CSS file...';
      const outputPath = path.resolve(options.output);
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await fs.writeFile(outputPath, result.css);

      spinner.succeed(chalk.green(`CSS generated successfully: ${outputPath}`));

      // Show stats
      const lines = result.css.split('\n').length;
      const size = result.css.length;
      console.log(chalk.gray(`  Lines: ${lines}`));
      console.log(chalk.gray(`  Size: ${size} bytes`));

      if (options.watch) {
        console.log(chalk.yellow('\nWatch mode enabled. Press Ctrl+C to stop.'));
        // TODO: Implement watch mode with file watcher
      }
    } catch (error) {
      spinner.fail(chalk.red('Build failed'));
      if (error instanceof Error) {
        console.error(chalk.red(error.message));
      }
      process.exit(1);
    }
  });
