import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {isUndefined, method} from 'lodash';
import {isEmpty} from 'lodash';
// export const baseURL = 'https://final.olaticket.com.au/';
export const baseURL = 'https://olaticket.com.au/';
axios.defaults.baseURL = baseURL;
axios.defaults.timeout = 30000;

export const HeaderData = async (update, saveBearerToken = false) => {
  console.log(
    saveBearerToken,
    'saveBearerToken',
    saveBearerToken === true || saveBearerToken === false,
    'saveBearerToken === true || saveBearerToken === false',
  );
  const token =
    saveBearerToken === true || saveBearerToken === false
      ? await AsyncStorage.getItem('token')
      : saveBearerToken;
  console.log(token, 'TOKEN');

  if (token == null) {
    return {
      'Content-Type': 'application/json',
    };
  } else if (update) {
    return {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'multipart/form-data',
    };
  } else {
    return {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
    };
  }
};
export const AllApi = async action => {
  let response = null;
  if (action.type_data.method == 'POST' || action.type_data.method == 'post') {
    console.log(action);
    response = await axios.post(action.type_data.endPoint, action.payload, {
      headers: await HeaderData(
        action.type_data.multipartFormData,
        action.type_data.saveBearerToken,
      ),
    });
  } else if (
    action.type_data.method == 'PUT' ||
    action.type_data.method == 'put'
  ) {
    response = await axios.put(action.type_data.endPoint, action.payload, {
      headers: await HeaderData(
        action.type_data.multipartFormData,
        action.type_data.saveBearerToken,
      ),
    });
  } else if (
    action.type_data.method == 'DELETE' ||
    action.type_data.method == 'delete'
  ) {
    response = await axios.delete(action.type_data.endPoint, {
      params: {...action.type_data.params},
      headers: await HeaderData(
        action.type_data.multipartFormData,
        action.type_data.saveBearerToken,
      ),
    });
  } else if (
    action.type_data.method === false &&
    typeof action.type_data.endPoint == 'function'
  ) {
    response = await action.type_data.endPoint();
    console.log('AS GDUKASGIUD SA', response, action.type_data.endPoint);
  } else {
    response = await axios.get(action.type_data.endPoint, {
      params: {...action.type_data.params},
      headers: await HeaderData(
        action.type_data.multipartFormData,
        action.type_data.saveBearerToken,
      ),
    });
  }
  if (action.type_data.saveBearerToken === true) {
    if (!isUndefined(response?.data?.access_token)) {
      console.log('response access_token', response);
      await AsyncStorage.setItem('token', response?.data?.access_token);
    } else if (!isUndefined(response?.data?.token)) {
      console.log('response token', response);
      await AsyncStorage.setItem('token', response?.data?.token);
    }
  }
  return response;
};

export const findAsyncToken = async () => {
  const token = await AsyncStorage.getItem('token');
  console.log('TOKEN', token, isEmpty(token));
  if (isEmpty(token)) {
    throw new Error('error');
  } else {
    return token;
  }
};
