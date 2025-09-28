import {ofType} from 'redux-observable';
import {catchError, switchMap, mergeMap, delay} from 'rxjs/operators';
import {from, of} from 'rxjs';
import {AllApi, findAsyncToken} from './AllApi';
import {navigate} from '../constants/RootNavigation';
import {errorConsole} from '../functions/HelperFunction';

export const AllEpic = action$ =>
  action$.pipe(
    ofType(
      'VIEW_CATEGORY_WISE_FETCHING_DATA_ATTEMPT',
      'VERIFY_FORGET_PASSWORD_CODE_FETCHING_DATA_ATTEMPT',
      'FORGOT_PASSOWRD_FETCHING_DATA_ATTEMPT',
      'DEACTIVATE_FETCHING_DATA_ATTEMPT',
      'QR_DETAIL_FETCHING_DATA_ATTEMPT',
      'LOGIN_FETCHING_DATA_ATTEMPT',
      'VERIFY_OTP_FETCHING_DATA_ATTEMPT',
      'REGISTER_FETCHING_DATA_ATTEMPT',
      'CATEGORY_FETCHING_DATA_ATTEMPT',
      'EVENT_DETAIL_FETCHING_DATA_ATTEMPT',
      'HISTORY_FETCHING_DATA_ATTEMPT',
      'EVENT_BOOKING_FETCHING_DATA_ATTEMPT',
      'EVENT_BOOKING_PAYMENT_FETCHING_DATA_ATTEMPT',
      'HISTORY_DETAIL_FETCHING_DATA_ATTEMPT',
      'SUBMIT_SUPPORT_FETCHING_DATA_ATTEMPT',
      'EDIT_PROFILE_FETCHING_DATA_ATTEMPT',
      'UPLOAD_IMAGE_FETCHING_DATA_ATTEMPT',
      'RESEND_FETCHING_DATA_ATTEMPT',
      'INBOX_FETCHING_DATA_ATTEMPT',
      'INBOX_COMMENTS_FETCHING_DATA_ATTEMPT',
      'GET_PRIVACY_FETCHING_DATA_ATTEMPT',
      'FORGOT_PASSWORD_FETCHING_DATA_ATTEMPT',
      'SEND_OTP_PASSWORD_FETCHING_DATA_ATTEMPT',
      'OTP_VERIFY_FETCHING_DATA_ATTEMPT',
      'CHAT_FETCHING_DATA_ATTEMPT',
      'INVITE_FETCHING_DATA_ATTEMPT',
      'REFERAL_LIST_FETCHING_DATA_ATTEMPT',
      'SOCIAL_LOGIN_FETCHING_DATA_ATTEMPT',
      'SITE_SETTING_FETCHING_DATA_ATTEMPT',

      'CHANGE_PASSWORD_FETCHING_DATA_ATTEMPT',
      'PROFILE_FETCHING_DATA_ATTEMPT',
      'NOTIFICATION_FETCHING_DATA_ATTEMPT',
      'LOGOUT_FETCHING_DATA_ATTEMPT',
      'REGISTER_DETAILS_FETCHING_DATA_ATTEMPT',
      'NOTIFICATION_LIST_FETCHING_DATA_ATTEMPT',
      'REGISTER_OTP_VERIFY_FETCHING_DATA_ATTEMPT',
      'GET_SERCURITY_QUESTION_FETCHING_DATA_ATTEMPT',
      'RESET_PASSWORD_FETCHING_DATA_ATTEMPT',
      'UPDATE_PROFILE_FETCHING_DATA_ATTEMPT',
      'UPDATE_PROFILE_IMAGE_FETCHING_DATA_ATTEMPT',
      'ADD_USER_LOCATION_FETCHING_DATA_ATTEMPT',
      'GET_LOCATION_LIST_FETCHING_DATA_ATTEMPT',
      'DELETE_ADDRESS_FETCHING_DATA_ATTEMPT',
      'EDIT_EMERGENCY_CONTACTS_FETCHING_DATA_ATTEMPT',
      'TRIP_FARE_FETCHING_DATA_ATTEMPT',
      'REQUEST_TRIP_FETCHING_DATA_ATTEMPT',
      'DECLINE_FETCHING_DATA_ATTEMPT',
      'TRIP_DETAILS_FETCHING_DATA_ATTEMPT',
      'RATE_DRIVER_FETCHING_DATA_ATTEMPT',
      'HISTORY_LIST_FETCHING_DATA_ATTEMPT',
      'LOGOUT_FETCHING_DATA_ATTEMPT',
      'REPORT_FETCHING_DATA_ATTEMPT',
      'GET_TERMS_FETCHING_DATA_ATTEMPT',
      'GET_HELP_FETCHING_DATA_ATTEMPT',
      'CHECK_CODE',
      'CHECK_EMAIL',
      'OPEN_TICKET_FETCHING_DATA_ATTEMPT',
      'LIST_SUPPORT_FETCHING_DATA_ATTEMPT',
      'CHANGE_USER_PASSWORD_FETCHING_DATA_ATTEMPT',
      'STRIPE_TOKEN_FETCHING_DATA_ATTEMPT',
      'COUPON_CODE_FETCHING_DATA_ATTEMPT',
    ),
    mergeMap(action =>
      from(AllApi(action)).pipe(
        mergeMap(response => {
          console.log(response);
          if (action.type_data.navigateTo != null) {
            navigate(action.type_data.navigateTo, action.type_data.params);
          }
          if (action.type_data.successInternalState) {
            action.type_data.successInternalState(response?.data);
          }
          return of({
            type: action.type_data.success,
            payload: response?.data,
          });
        }),
        catchError(err => {
          errorConsole(err);
          if (action.type_data?.failureInternalState) {
            action.type_data?.failureInternalState(err?.response?.data);
          }
          return of({type: action.type_data?.failure, payload: err.response});
        }),
      ),
    ),
  );
export const LoggedInEpic = action$ =>
  action$.pipe(
    ofType('RESET_ALL_LOADING'),
    switchMap(action =>
      from(findAsyncToken()).pipe(
        mergeMap(response => {
          console.log(response);
          if (action.type_data.navigateTo != null) {
            navigate(action.type_data.navigateTo, action.type_data.params);
          }
          if (action.type_data.successInternalState) {
            action.type_data.successInternalState(response);
          }
          return of({
            type: action.type_data.success,
            payload: response?.data,
          });
        }),
        catchError(err => {
          errorConsole(err);
          if (action.type_data.failureInternalState) {
            action.type_data.failureInternalState(err?.response);
          }
          return of({type: action.type_data.failure, payload: err.response});
        }),
      ),
    ),
  );
