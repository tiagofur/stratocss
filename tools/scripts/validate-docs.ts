#!/usr/bin/env node
/**
 * Script to validate documentation links and structure
 */

import { execSync } from 'child_process';
import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, extname } from 'path';

interface DocFile {
  path: string;
  links: string[];
  brokenLinks: string[];
}

const docsDir = join(process.cwd(), 'apps/docs');

function findMarkdownFiles(dir: string): string[] {
  const files: string[] = [];

  if (!existsSync(dir)) return files;

  const entries = readdirSync(dir);

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      files.push(...findMarkdownFiles(fullPath));
    } else if (extname(entry) === '.md') {
      files.push(fullPath);
    }
  }

  return files;
}

function extractLinks(content: string): string[] {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const links: string[] = [];
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    links.push(match[2]);
  }

  return links;
}

function validateLink(link: string, basePath: string): boolean {
  // External links (http, https, mailto)
  if (/^https?:\/\//.test(link) || /^mailto:/.test(link)) {
    return true;
  }

  // Absolute path
  if (link.startsWith('/')) {
    const targetPath = join(docsDir, link.replace(/^\//, ''));
    return existsSync(targetPath);
  }

  // Relative path
  const targetPath = join(basePath, link);
  return existsSync(targetPath);
}

async function validateDocs() {
  console.log('🔍 Validating documentation...\n');

  const markdownFiles = findMarkdownFiles(docsDir);
  const docFiles: DocFile[] = [];

  console.log(`Found ${markdownFiles.length} markdown files\n`);

  // Process each file
  for (const filePath of markdownFiles) {
    const content = readFileSync(filePath, 'utf-8');
    const links = extractLinks(content);
    const brokenLinks: string[] = [];

    for (const link of links) {
      if (!validateLink(link, filePath)) {
        brokenLinks.push(link);
      }
    }

    docFiles.push({
      path: filePath,
      links,
      brokenLinks,
    });

    if (brokenLinks.length > 0) {
      console.log(`❌ ${filePath.replace(docsDir, '')}`);
      brokenLinks.forEach((link) => console.log(`  - ${link}`));
    }
  }

  // Summary
  console.log('\n📊 Summary:');
  const totalLinks = docFiles.reduce((sum, f) => sum + f.links.length, 0);
  const totalBroken = docFiles.reduce((sum, f) => sum + f.brokenLinks.length, 0);

  console.log(`Total files: ${markdownFiles.length}`);
  console.log(`Total links: ${totalLinks}`);
  console.log(`Broken links: ${totalBroken}`);

  if (totalBroken > 0) {
    console.log('\n❌ Documentation has broken links!');
    process.exit(1);
  } else {
    console.log('\n✅ All documentation links are valid!');
    process.exit(0);
  }
}

validateDocs().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
