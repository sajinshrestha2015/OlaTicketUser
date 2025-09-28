import {assert} from 'chai';
import moment from 'moment';
import Utilities from '../helper/Utilities';
import BaseData from '../testData/BaseData';
import testData from '../testData/TestData';
class EventPage {
  // Form headers
  get headerText() {
    return by.id('header-text');
  }

  get scrollableView() {
    return by.id('scrollableView');
  }
  get scrollableViewVenue() {
    return by.id('scrollableViewVenue');
  }
  get scrollableViewEventDetails() {
    return by.id('scrollableViewEventDetails');
  }

  get categoryLabel() {
    return by.id('formLabel-category');
  }
  get categoryPicker() {
    return by.id('formPicker-category');
  }
  get categoryPickerValue() {
    return by.id('formPicker-category-value');
  }

  get nameLabel() {
    return by.id('formLabel-name');
  }
  get nameInput() {
    return by.id('formInput-name');
  }

  get imageLabel() {
    return by.id('formLabel-image');
  }
  get imageChoose() {
    return by.id('formChoose-image');
  }

  get is_popularLabel() {
    return by.id('formLabel-is_popular');
  }
  get is_popularCheckbox() {
    return by.id('formCheckbox-is_popular');
  }

  get is_featuredLabel() {
    return by.id('formLabel-is_featured');
  }
  get is_featuredCheckbox() {
    return by.id('formCheckbox-is_featured');
  }
  get firstContinueButton() {
    return by.id('first-continue-button');
  }
  get secondContinueButton() {
    return by.id('second-continue-button');
  }
  get eventDate() {
    return {
      icon: by.id('formDatePickerIcon-event_start_date'),
      done: by.id('formDatePickerDone-event_start_date'),
      date: by.id('formDatePicker-event_start_date'),
    };
  }

  get eventTime() {
    return {
      icon: by.id('formDatePickerIcon-event_start_time'),
      done: by.id('formDatePickerDone-event_start_time'),
      date: by.id('formDatePicker-event_start_time'),
    };
  }
  get venueLabel() {
    return by.id('formLabel-venue');
  }
  get addVenueIcon() {
    return by.id('addVenue-rightImg');
  }
  get venueAddress() {
    return by.id('formAddVenue-Address');
  }
  get venueCapacity() {
    return by.id('formAddVenue-Capacity');
  }
  get venueContactName() {
    return by.id('formAddVenue-ContactName');
  }
  get venueContactEmail() {
    return by.id('formAddVenue-ContactEmail');
  }
  get venuePhone() {
    return by.id('formAddVenue-Phone');
  }
  get venueWebsite() {
    return by.id('formAddVenue-Website');
  }
  get venueName() {
    return by.id('formAddVenue-Name');
  }
  get venueButton() {
    return by.id('formAddVenue-button');
  }

  get ticketLabel() {
    return by.id('formLabel-ticket');
  }
  ticketKind(item) {
    return by.id(`formTicketKind-${item}`);
  }
  get formTicketNo() {
    return by.id('formTicketNo');
  }
  formTicketType(item) {
    return by.id(`formTicketType-${item}`);
  }
  get formTicketPrice() {
    return by.id('formTicketPrice');
  }
  get ticketButton() {
    return by.id('formAddTicket-button');
  }
  get organizerName() {
    return by.id('formOrganizer-Name');
  }
  get organizerEmail() {
    return by.id('formOrganizer-Email');
  }
  get organizerContactNumber() {
    return by.id('formOrganizer-ContactNumber');
  }
  get organizerDescription() {
    return by.id('formOrganizer-Description');
  }
  get organizerButton() {
    return by.id('formOrganizer-Button');
  }

  //Support fuctions
  async selectImage() {
    await element(this.imageChoose).tap();
    await element(by.text('Gallery')).tap();

    await element(by.type('UITableViewCellContentView')).atIndex(0).tap();
    await element(by.type('QBAssetCell')).atIndex(2).tap();
    await element(by.text('Choose')).tap();
  }
  async setTheText(text, myElement, beforeReturnCb = async myElement => {}) {
    try {
      await myElement.typeText(text.toString());
      await beforeReturnCb(myElement);
      await myElement.tapReturnKey();
    } catch (e) {
      console.log('alsdkfmhklasd hflkasd', e);
    }
  }
  async replaceTheText(
    text,
    myElement,
    beforeReturnCb = async myElement => {},
  ) {
    await myElement.replaceText(text.toString());
    await beforeReturnCb(myElement);
    await myElement.tapReturnKey();
  }
  async setDateTimePicker(
    {day, month, year, hours, minute},
    myElement,
    time = false,
  ) {
    await element(myElement.icon).tap();

    await Utilities.selectDateTimePickerDate(
      element(myElement.date),
      time
        ? {hours, minute}
        : {
            day,
            month,
            year,
          },
      time,
    );
    await element(myElement.done).tap();
  }
  async selectTicket(formData) {
    await element(this.formTicketType(formData.ticket_type)).tap();
    if (formData.ticket_type == 'free') {
      await element(this.formTicketNo).typeText(formData.ticket_no);
      await element(this.formTicketNo).tapReturnKey();
    } else {
      await element(this.ticketKind(formData.ticket_kind)).tap();
      await element(this.formTicketNo).typeText(formData.ticket_no);
      await element(this.formTicketNo).tapReturnKey();
      await element(this.formTicketPrice).typeText(formData.ticket_price);
      await element(this.formTicketPrice).tapReturnKey();
    }
    await element(this.ticketButton).tap();
  }
  async setVenueDetails(formData) {
    await this.setTheText(formData.venue_name, element(this.venueName));

    await this.setTheText(
      formData.venue_address,
      element(this.venueAddress),
      async () => {
        await element(
          by.text('123 Nerang Street, Southport QLD, Australia'),
        ).tap();
      },
    );

    await this.setTheText(formData.venue_capacity, element(this.venueCapacity));
    await this.setTheText(
      formData.venue_contact_name,
      element(this.venueContactName),
    );
    await this.setTheText(
      formData.venue_contact_email,
      element(this.venueContactEmail),
    );
    await Utilities.scrollToElement(
      element(this.venueWebsite),
      this.scrollableViewVenue,
      100,
      'down',
      NaN,
      0.5,
    );
    await this.setTheText(formData.venue_phone, element(this.venuePhone));
    await this.setTheText(formData.venue_website, element(this.venueWebsite));
    await element(this.venueButton).tap();
  }

  // Function encapsulation
  async fillTheForm(formData) {
    await element(this.categoryPicker).tap();
    await element(by.text(formData.category)).tap();

    await this.selectImage();

    await this.setTheText(formData.name, element(this.nameInput));

    await Utilities.scrollToElement(
      element(this.is_popularCheckbox),
      this.scrollableView,
      100,
      'down',
      NaN,
      0.5,
    );
    if (this.is_popularCheckbox) {
      await element(this.is_popularCheckbox).tap();
    }
    if (this.is_featuredCheckbox) {
      await element(this.is_featuredCheckbox).tap();
    }
    await element(this.firstContinueButton).tap();

    await this.setDateTimePicker(
      {day: formData.day, month: formData.month, year: formData.year},
      this.eventDate,
    );
    await this.setDateTimePicker(
      {hours: formData.hours, minute: formData.minute},
      this.eventTime,
      true,
    );
    await element(this.venueLabel).tap();
    await element(this.addVenueIcon).tap();
    await this.setVenueDetails({
      venue_name: formData.venue_name,
      venue_address: formData.venue_address,
      venue_capacity: formData.venue_capacity,
      venue_contact_name: formData.venue_contact_name,
      venue_contact_email: formData.venue_contact_email,
      venue_phone: formData.venue_phone,
      venue_website: formData.venue_website,
    });
    await Utilities.scrollToElement(
      element(this.secondContinueButton),
      this.scrollableViewEventDetails,
      100,
      'down',
      NaN,
      0.5,
    );
    await element(this.ticketLabel).tap();
    await this.selectTicket(formData);
    await Utilities.scrollToElement(
      element(this.secondContinueButton),
      this.scrollableViewEventDetails,
      100,
      'down',
      NaN,
      0.5,
    );
    await element(this.secondContinueButton).tap();

    await this.setTheText(formData.organizer_name, element(this.organizerName));
    await this.setTheText(
      formData.organizer_email,
      element(this.organizerEmail),
    );
    await this.setTheText(
      formData.organizer_number,
      element(this.organizerContactNumber),
    );
    await this.setTheText(
      formData.organizer_description,
      element(this.organizerDescription),
    );
    await element(by.text('Description')).tap();
    // await Utilities.scrollToElement(
    //   element(this.secondContinueButton),
    //   this.scrollableViewEventDetails,
    //   100,
    //   'down',
    //   NaN,
    //   0.5,
    // );
    await element(this.organizerButton).tap();
  }

  //Check the data
  async checkTheForm(formData) {
    await expect(element(this.categoryPickerValue)).toHaveText(
      formData.category,
    );
    await element(this.categoryPicker).tap();
    await element(by.text(formData.category1)).tap();

    await this.selectImage();
    await expect(element(this.nameInput)).toHaveText(formData.name);
    await this.replaceTheText(formData.name1, element(this.nameInput));

    await Utilities.scrollToElement(
      element(this.is_popularCheckbox),
      this.scrollableView,
      100,
      'down',
      NaN,
      0.5,
    );
    if (this.is_popularCheckbox) {
      await element(this.is_popularCheckbox).tap();
    }
    if (this.is_featuredCheckbox) {
      await element(this.is_featuredCheckbox).tap();
    }
    await element(this.firstContinueButton).tap();

    await this.setDateTimePicker(
      {day: formData.day1, month: formData.month1, year: formData.year1},
      this.eventDate,
    );
    await this.setDateTimePicker(
      {hours: formData.hours1, minute: formData.minute1},
      this.eventTime,
      true,
    );
    await element(this.venueLabel).tap();
    await element(this.addVenueIcon).tap();
    await this.setVenueDetails({
      venue_name: formData.venue_name1,
      venue_address: formData.venue_address1,
      venue_capacity: formData.venue_capacity1,
      venue_contact_name: formData.venue_contact_name1,
      venue_contact_email: formData.venue_contact_email1,
      venue_phone: formData.venue_phone1,
      venue_website: formData.venue_website1,
    });
    await element(this.ticketLabel).tap();
    await this.selectTicket({
      ticket_type: formData.ticket_type1,
      ticket_kind: formData.ticket_kind1,
      ticket_no: formData.ticket_no1,
      ticket_price: formData.ticket_price1,
    });
    await Utilities.scrollToElement(
      element(this.secondContinueButton),
      this.scrollableViewEventDetails,
      100,
      'down',
      NaN,
      0.5,
    );
    await element(this.secondContinueButton).tap();

    await this.replaceTheText(
      formData.organizer_name1,
      element(this.organizerName),
    );
    await this.replaceTheText(
      formData.organizer_email1,
      element(this.organizerEmail),
    );
    await this.replaceTheText(
      formData.organizer_number1,
      element(this.organizerContactNumber),
    );
    await this.replaceTheText(
      formData.organizer_description1,
      element(this.organizerDescription),
    );

    await element(this.organizerButton).tap();
  }
}

export default new EventPage();
