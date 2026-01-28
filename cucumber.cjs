module.exports = {
  default: {
    paths: ['tests/features/**/*.feature'],
    require: ['tests/steps/**/*.js', 'tests/hooks/**/*.js'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    publishQuiet: true
  }
};
