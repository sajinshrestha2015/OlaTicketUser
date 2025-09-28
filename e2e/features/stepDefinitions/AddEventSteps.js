import {Then, setDefaultTimeout} from '@cucumber/cucumber';
import HeaderTopPOM from '../../../src/component/header/HeaderTopPOM';
import TabRoutesPOM from '../../../src/routes/TabRoutesPOM';
import HomePOM from '../../../src/screens/home/homeScreen/HomePOM';
import EventPage from '../../pageObjects/EventPage';
setDefaultTimeout(120 * 1000);

Then(
  'I press {string} on Tab Navigation',
  {timeout: 240 * 1000},
  async data => {
    await TabRoutesPOM.onPressTab(data);
  },
);
Then('I press {string} on Category Menu', {timeout: 240 * 1000}, async data => {
  await HomePOM.onPress(data);
});
Then('I press {string} on View All', {timeout: 240 * 1000}, async data => {
  await HomePOM.onPressViewAll(data);
  await HeaderTopPOM.onPressBack();
});
