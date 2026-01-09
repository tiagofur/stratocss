import { Command } from 'commander';
import chalk from 'chalk';
import { VERSION } from '@strato-css/core';

export const versionCommand = new Command('version')
  .description('Show CLI and framework version information')
  .action(() => {
    console.log(chalk.bold('\n📦 Strato CSS Versions:\n'));

    console.log(chalk.gray('CLI:'), chalk.cyan(`@strato-css/cli@0.0.1`));
    console.log(chalk.gray('Core:'), chalk.cyan(`@strato-css/core@${VERSION}`));

    console.log(chalk.gray('\nNode.js:'), chalk.green(process.version));

    console.log(chalk.gray('\nFor more information, visit:'), chalk.cyan('https://stratocss.dev'));
    console.log('');
  });
