import {Given, setDefaultTimeout} from '@cucumber/cucumber';

setDefaultTimeout(120 * 1000);

Given('I press skip button', {timeout: 60 * 1000}, async () => {
  await element(by.id('skipBoarding')).tap();
});
