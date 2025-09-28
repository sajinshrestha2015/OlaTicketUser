import {
  BeforeAll,
  Before,
  BeforeStep,
  AfterStep,
  After,
  AfterAll,
} from '@cucumber/cucumber';
import {init, beforeEach, afterEach, cleanup} from 'detox';
import {detox as config} from '../../../package.json';
import testData from '../../testData/TestData';
import moment from 'moment';
import Utilities from '../../helper/Utilities';
import {mkdirp} from 'fs-extra';
const date = moment().format('DD-MM-YYY_HH-mm-ss_a');
import report from '../../helper/ReportGeneration';
import {replaceInFile} from 'replace-in-file';
let exeStart;
BeforeAll({timeout: 120 * 1000}, async () => {
  exeStart = moment();
  console.log('ExeStart:', moment(exeStart).format('HH:mm:ss'));
  mkdirp('e2e/reports/');
  await init(config);
});

Before(async testCase => {
  console.log(':::Before');
  let instanceBoolean = true;

  await device.launchApp({
    delete: instanceBoolean,
    permissions: {
      notifications: 'YES',
      photos: 'YES',
      medialibrary: 'YES',
      camera: 'YES',
    },
    newInstance: true,
  });

  const testSummary = {
    fullName: testCase.pickle.name,
    status: 'running',
  };

  await beforeEach(testSummary);
});
BeforeStep(() => {
  console.log(':::BeforeEach');
});
After(async scenario => {
  console.log(':::After');
  const testSummary = {
    fullName: scenario.pickle.name,
    status: scenario.result.status.toLowerCase(),
  };

  if (scenario.result.status === 'FAILED') {
    const scenarioName = scenario.pickle.name.replace(/\s+/g, '-');
    await device.takeScreenshot(
      `${device.getPlatform()}_${scenarioName}_${date}`,
    );
  }

  await afterEach(testSummary);
});
AfterStep(async function (step) {
  if (step.result.status !== 'FAILED') {
    const stepName = step.pickleStep.text.replace(/\s+/g, '-');
    await this.attach(
      await Utilities.takeScreenshotStream(
        `${device.getPlatform()}_${stepName}_${date}`,
      ),
      'image/png',
    );
  }
});
AfterAll(async () => {
  const deviceOS = device.getPlatform();
  await cleanup();
  const exeEnd = moment();
  console.log('ExeEnd:', moment(exeEnd).format('HH:mm:ss'));

  const options = {
    files: 'e2e/Gulpfile.js',
    from: new RegExp('reporter.generate.*'),
    to: `reporter.generate(${report.getReportValues(
      deviceOS,
      exeStart,
      exeEnd,
    )})`,
  };
  await replaceInFile(options);
});
