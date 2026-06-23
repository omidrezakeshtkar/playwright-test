module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Semantic commits without scope: `feat: add login test` not `feat(auth): …`
    'scope-empty': [2, 'always'],
    'subject-full-stop': [2, 'never', '.'],
    'subject-max-length': [2, 'always', 50],
    'header-max-length': [2, 'always', 72],
    'body-max-line-length': [2, 'always', 100],
    'type-enum': [
      2,
      'always',
      ['chore', 'ci', 'docs', 'feat', 'fix', 'perf', 'refactor', 'revert', 'style', 'test'],
    ],
  },
};
