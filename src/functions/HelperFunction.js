import {isUndefined} from 'lodash';
import {Alert} from 'react-native';
import {showMessage, hideMessage} from 'react-native-flash-message';
import {navigate} from '../constants/RootNavigation';

export const CustomAlert = (message, type = 'danger') => {
  showMessage({
    message: message,
    type: type,
    autoHide: true,
    duration: 3000,
  });
};
export const removeTags = str => {
  if (str === null || str === '') return false;
  else str = str?.toString();

  // Regular expression to identify HTML tags in
  // the input string. Replacing the identified
  // HTML tag with a null string.
  var text = str?.replace(/(<([^>]+)>)/gi, '');
  var entities = [
    ['amp', '&'],
    ['apos', "'"],
    ['#x27', "'"],
    ['#x2F', '/'],
    ['#39', "'"],
    ['#47', '/'],
    ['lt', '<'],
    ['gt', '>'],
    ['nbsp', ' '],
    ['quot', '"'],
    ['bull', '•'],
    ['rsquo', "'"],
  ];

  for (var i = 0, max = entities.length; i < max; ++i)
    text = text?.replace(
      new RegExp('&' + entities[i][0] + ';', 'g'),
      entities[i][1],
    );

  return text;
};
export const errorConsole = error => {
  if (error == 'Error: Network Error') {
    CustomAlert('Check your network connection', 'danger');
  } else if (
    error.response &&
    error?.response?.data?.message == 'Invalid access token' &&
    error?.response?.status === 401
  ) {
    console.log('error.response', error.response);

    console.log('error?.response?.data', error?.response?.data);
    console.log('error?.response?.config.data', error?.response?.config?.data);
    console.log('error?.response?.status', error?.response?.status);
    if (error?.response?.status == 404) {
      CustomAlert('Server not found', 'success');
      return;
    }
    console.log('error?.response?.headers', error?.response?.headers);
    Alert.alert(
      'Session Expired!!',
      'You will be redirected to Login Screen.',
      [
        {
          text: 'Ok',
          onPress: () => {
            navigate('Login');
          },
        },
      ],
    );
  } else if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    console.log('error?.response?.data', error?.response?.data);
    console.log('error?.response?.config.data', error?.response?.config?.data);
    console.log('error?.response?.status', error?.response?.status);
    console.log('error?.response?.headers', error?.response?.headers);
    if (!isUndefined(error?.response?.data?.detail)) {
      CustomAlert(error?.response?.data?.detail, 'danger');
    } else if (!isUndefined(error?.response?.data?.error_key)) {
      CustomAlert('Invalid Mobile or Pin', 'danger');
    } else {
      CustomAlert(
        !isUndefined && !isArray(error?.response?.data?.errors)
          ? error?.response?.data?.errors
          : error?.response?.data?.message
          ? error?.response?.data?.message
          : error?.response?.data?.error?.message,
        'danger',
      );
    }
    return;
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    console.log('error.request', error?.request);
    console.log(error?.request?._response);
    CustomAlert(error?.request?._response, 'danger');
    return;
  } else {
    // Something happened in setting up the request that triggered an Error
    console.log('Error', error.message);
    return;
  }
  console.log(error.config);
};
