const gulp = require('gulp');
const reporter = require('multiple-cucumber-html-reporter');

gulp.task('report-generation', async () => {
  reporter.generate({"jsonDir":".tmp/","reportPath":"reports/","pageTitle":"Ola Ticket (Admin) - ios Test Automation Report","reportName":"Ola Ticket (Admin) - ios Test Automation Report: Regression Test Suite","displayDuration":true,"metadata":{"device":"iPhone 11","platform":{"name":"ios","version":"14.5"},"app":{"name":"membersApp","version":"1.0.0"}},"customData":{"title":"Run Information","data":[{"label":"Execution Start Date","value":"Tuesday, 8th of August 2023"},{"label":"Execution Start Time","value":"07:30:46"},{"label":"Execution End Time","value":"07:31:12"},{"label":"Execution Duration","value":"00:00:25"},{"label":"Environment","value":"UAT"},{"label":"Framework","value":"Detox"}]}})
});
