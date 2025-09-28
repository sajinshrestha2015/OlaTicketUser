import {When, Then, setDefaultTimeout} from '@cucumber/cucumber';

setDefaultTimeout(120 * 1000);

//I put down my credential '<username>' and '<password>'
When(
  'I put down my credential {string} and {string}',
  {timeout: 60 * 1000},
  async (username, password) => {
    await element(by.id('login-email')).typeText(username);
    await element(by.id('login-email')).tapReturnKey();
    await element(by.id('login-password')).typeText(password);
    await element(by.id('login-password')).tapReturnKey();
    // await device.pressBack();
  },
);
Then('I press login', {timeout: 60 * 1000}, async () => {
  await element(by.id('login-button')).tap();
});

// And I press 'profile' tab navigation
Then(
  'I press {string} tab navigation',
  {timeout: 60 * 1000},
  async navigationId => {
    await element(by.id(`tab-${navigationId}`)).tap();
  },
);
// Then I press on logout
Then('I press on logout', async () => {
  await element(by.id(`logout-button`)).tap();
});
