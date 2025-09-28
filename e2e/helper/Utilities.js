import {getText} from 'detox-getprops';
import BaseData from '../testData/BaseData';
import {copyFile as _copyFile, createReadStream} from 'fs-extra';
import tempfile from 'tempfile';
import {promisify} from 'util';
const copyFile = promisify(_copyFile);
class Utilities {
  async takeScreenshotStream(screenshotName) {
    const imagePath = await device.takeScreenshot(screenshotName);
    const persistedImagePath = tempfile('.png');
    await copyFile(imagePath, persistedImagePath);
    return createReadStream(persistedImagePath);
  }
  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  async typeInElement(mobileElement, text) {
    await device.disableSynchronization();
    await mobileElement.replaceText(text);
    await mobileElement.tapReturnKey();
    await device.enableSynchronization();
  }
  async selectCalendarDate(weekday, day, month, year) {
    while (
      (await this.softTextAssertion(
        element(by.id('HEADER_MONTH_NAME')),
        `${month} ${year}`,
      )) === false
    ) {
      await element(by.id('native.calendar.CHANGE_MONTH_RIGHT_ARROW')).tap();
    }
    await element(by.label(` ${weekday} ${day} ${month} ${year} `))
      .atIndex(0)
      .tap();
  }
  async selectDateTimePickerDate(
    elementDatePicker,
    {day, month, year, hours, minute},
    time = false,
  ) {
    if (device.getPlatform() === 'ios') {
      await elementDatePicker.setDatePickerDate(
        time ? `${hours}:${minute}` : `${day}-${month}-${year}`,
        time ? 'HH:mm' : 'dd-MM-yyyy',
      );
    } else {
      // await element(by.text("2003")).tap();
      // while (
      //   (await Utilities.softElementAssertion(element(by.text(year)))) === false
      // ) {
      //   await element(by.type("android.widget.ListView")).swipe(
      //     "down",
      //     "slow",
      //     0.1
      //   );
      // }
      // await element(by.text(year)).tap();
      // await element(by.text(day)).tap();
      if (time) {
        await element(by.type('android.widget.EditText'))
          .atIndex(1)
          .typeText(minute);
        await element(by.type('android.widget.EditText'))
          .atIndex(1)
          .tapReturnKey();
        //Bug fixes of detox library
        await element(by.type('android.widget.EditText'))
          .atIndex(0)
          .clearText();
        await element(by.type('android.widget.EditText'))
          .atIndex(0)
          .typeText(BaseData.getMonth(hours));
        await element(by.type('android.widget.EditText'))
          .atIndex(0)
          .tapReturnKey();
      } else {
        await element(by.type('android.widget.EditText'))
          .atIndex(2)
          .typeText(year);
        await element(by.type('android.widget.EditText'))
          .atIndex(2)
          .tapReturnKey();
        await element(by.type('android.widget.EditText'))
          .atIndex(1)
          .typeText(day);
        await element(by.type('android.widget.EditText'))
          .atIndex(1)
          .tapReturnKey();
        //Bug fixes of detox library
        await element(by.type('android.widget.EditText'))
          .atIndex(0)
          .clearText();
        await element(by.type('android.widget.EditText'))
          .atIndex(0)
          .typeText(BaseData.getMonth(month));
        await element(by.type('android.widget.EditText'))
          .atIndex(0)
          .tapReturnKey();
      }
    }
  }
  async scrollToElement(
    targetElement,
    backgroundElement,
    pixels,
    direction,
    xCoords = NaN,
    yCoords = NAN,
  ) {
    // if (direction === "left" || direction === "right") {
    //   await this.scrollHorizontallyToElement(
    //     element(backgroundElement),
    //     direction,
    //     targetElement
    //   );
    // } else {
    await waitFor(targetElement)
      .toBeVisible()
      .whileElement(backgroundElement)
      .scroll(pixels, direction, direction == 'left' ? 0.25 : xCoords, yCoords);
    // }
  }
  // async scrollHorizontallyToElement(background, direction, targetElement) {
  //   while ((await this.softElementAssertion(targetElement)) === false) {
  //     const scrollDirection = direction == "left" ? "right" : "left";
  //     await background.swipe(scrollDirection, "slow", 0.3);
  //   }
  // }
  async softElementAssertion(mobileElement) {
    try {
      await expect(mobileElement).toBeVisible();
      return true;
    } catch {
      return false;
    }
  }
  async softTextAssertion(mobileElement, text) {
    try {
      await expect(mobileElement).toHaveText(text);
      return true;
    } catch {
      return false;
    }
  }
  async getElementText(mobileElement) {
    if (device.getPlatform() === 'ios') {
      const attr = await mobileElement.getAttributes();
      return attr.text;
    } else {
      return await getText(mobileElement);
    }
  }
}

export default new Utilities();
