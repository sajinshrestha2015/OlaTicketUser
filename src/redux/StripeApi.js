import axios1 from 'axios';
import {get} from 'lodash';

// axios.defaults.baseURL = "https://test.heritagewalk.app/api/v1";

class StripeApi {
  tokens(card, key = 'sk_test_xnGBUPuA42usZIkiLjKJSzoS00kDhw2iwi') {
    return axios1.post(
      'https://api.stripe.com/v1/tokens',
      'card[number]=' +
        encodeURIComponent(card.number) +
        '&' +
        'card[exp_month]=' +
        encodeURIComponent(card.month) +
        '&' +
        'card[exp_year]=' +
        encodeURIComponent(card.year) +
        '&' +
        'card[name]=' +
        encodeURIComponent(card.name) +
        'card[cvc]=' +
        encodeURIComponent(card.cvc),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          // Authorization: 'Bearer ' + key,
          Authorization:
            'Bearer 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',
        },
      },
    );
  }
  /**
   *
   * @param {id, email} param0
   * @returns
   */
  customers({id, email}, key = 'sk_test_xnGBUPuA42usZIkiLjKJSzoS00kDhw2iwi') {
    return axios1.post(
      'https://api.stripe.com/v1/customers',
      'source=' +
        encodeURIComponent(id) +
        '&' +
        'email=' +
        encodeURIComponent(email),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          // Authorization: 'Bearer ' + key,
          Authorization:
            'Bearer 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',
        },
      },
    );
  }
  charges(
    {
      id,
      amount,
      user = {
        first_name: 'FName',
        last_name: 'LName',
        email: 'example@example.com',
        id: '',
      },
      customerId = null,
    },
    key = 'sk_test_xnGBUPuA42usZIkiLjKJSzoS00kDhw2iwi',
  ) {
    const myAmount = parseFloat(amount).toFixed(2);
    const AMT =
      myAmount.indexOf('.') !== -1
        ? myAmount.split('.').join('')
        : myAmount + '00';
    const data1 = id
      ? 'amount=' +
        encodeURIComponent(AMT) +
        '&' +
        'currency=' +
        encodeURIComponent('AUD') +
        '&' +
        'description=' +
        encodeURIComponent(
          'Charge from your order at Event Management App. Name: ' +
            user.first_name +
            ' ' +
            user.last_name +
            ' email:' +
            user.email +
            ' event id: ' +
            user.id,
        ) +
        '&' +
        'statement_descriptor=' +
        encodeURIComponent('CHR_CLASSIDEALS') +
        '&' +
        'source=' +
        encodeURIComponent(id)
      : 'amount=' +
        encodeURIComponent(AMT) +
        '&' +
        'currency=' +
        encodeURIComponent('AUD') +
        '&' +
        'description=' +
        encodeURIComponent(
          'Charge from your order at Classi Deal App. Name: ' +
            user.first_name +
            ' ' +
            user.last_name +
            ' email:' +
            user.email +
            ' token customers: ' +
            customerId,
        ) +
        '&' +
        'statement_descriptor=' +
        encodeURIComponent('CHR_CLASSIDEALS') +
        '&' +
        'customer=' +
        encodeURIComponent(customerId);
    return axios1.post('https://api.stripe.com/v1/charges', data1, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        // Authorization: 'Bearer ' + key,
        Authorization:
          'Bearer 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',
      },
    });
  }
}

export default new StripeApi();
