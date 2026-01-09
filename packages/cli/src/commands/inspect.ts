import { Command } from 'commander';
import chalk from 'chalk';
import { createGenerator } from '@strato-css/core';

export const inspectCommand = new Command('inspect')
  .description('Inspect and analyze utility classes')
  .argument('<classes>', 'Utility classes to inspect')
  .action(async (classes) => {
    try {
      const generator = createGenerator();

      console.log(chalk.bold('\n🔍 Inspecting Classes:\n'));
      console.log(chalk.gray('Input:'), chalk.cyan(classes));

      // Generate CSS for the classes
      const result = await generator.generate(classes);

      if (!result.css) {
        console.log(chalk.yellow('\n⚠️  No CSS generated'));
        return;
      }

      // Show matched classes
      console.log(chalk.gray('\nMatched Classes:'));
      result.matched.forEach((matched) => {
        console.log(chalk.green(`  ✓ ${matched}`));
      });

      // Show generated CSS
      console.log(chalk.gray('\nGenerated CSS:'));
      console.log(chalk.white(result.css));

      // Show unmatched classes if any
      const inputClasses = classes.split(/\s+/);
      const unmatched = inputClasses.filter(c => !result.matched.includes(c));

      if (unmatched.length > 0) {
        console.log(chalk.yellow('\n⚠️  Unmatched Classes:'));
        unmatched.forEach((c) => {
          console.log(chalk.yellow(`  ✗ ${c}`));
        });
      }
    } catch (error) {
      console.error(chalk.red('Inspection failed'));
      if (error instanceof Error) {
        console.error(chalk.red(error.message));
      }
      process.exit(1);
    }
  });
