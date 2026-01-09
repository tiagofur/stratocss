const base = require('./base');

module.exports = {
  ...base,
  rules: {
    ...base.rules,
    '@typescript-eslint/explicit-module-boundary-types': 'off'
  }
};
