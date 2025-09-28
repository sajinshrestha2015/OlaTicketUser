import moment from 'moment';

class ReportGeneration {
  getReportValues(deviceOS, exeStart, exeEnd) {
    const isIOS = deviceOS == 'ios' ? true : false;
    deviceOS == isIOS ? 'iOS' : 'Android';
    const deviceName = isIOS ? 'iPhone 11' : 'Pixel XL';
    const deviceVersion = isIOS ? '14.5' : '10';

    return JSON.stringify({
      jsonDir: '.tmp/',
      reportPath: 'reports/',
      pageTitle: `Ola Ticket (Admin) - ${deviceOS} Test Automation Report`,
      reportName: `Ola Ticket (Admin) - ${deviceOS} Test Automation Report: Regression Test Suite`,
      displayDuration: true,
      metadata: {
        device: deviceName,
        platform: {
          name: deviceOS,
          version: deviceVersion,
        },
        app: {
          name: 'membersApp',
          version: '1.0.0',
        },
      },
      customData: {
        title: 'Run Information',
        data: [
          {
            label: 'Execution Start Date',
            value: moment(exeStart).format('dddd, Do of MMMM YYYY'),
          },
          {
            label: 'Execution Start Time',
            value: moment(exeStart).format('HH:mm:ss'),
          },
          {
            label: 'Execution End Time',
            value: moment(exeEnd).format('HH:mm:ss'),
          },
          {
            label: 'Execution Duration',
            value: moment
              .utc(
                moment(exeEnd, 'DD/MM/YYYY HH:mm:ss').diff(
                  moment(exeStart, 'DD/MM/YYYY HH:mm:ss'),
                ),
              )
              .format('HH:mm:ss'),
          },
          {label: 'Environment', value: 'UAT'},
          {label: 'Framework', value: 'Detox'},
        ],
      },
    });
  }
}

export default new ReportGeneration();
