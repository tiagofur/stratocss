module.exports = {
  root: true,
  // Use the shared config from the workspace package
  extends: [require.resolve('@strato-css/config/eslint/base')],
  ignorePatterns: ['dist', 'coverage', 'node_modules', 'CHANGELOG.md', '.turbo', '.changeset'],
};
