let initialState = {
  noti: {},
  response: {},
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case 'NOTIFICATION_FETCHING_DATA_SUCCESS':
      let notificationData = {};
      if (action.payload.data.current_page == 1) {
        notificationData = action.payload.data;
      } else {
        notificationData = {
          ...action.payload.data,
          data: [...state.noti.data, ...action.payload.data],
        };
      }
      return {
        ...state,
        noti: notificationData,
        isFetching: false,
        isError: false,
      };
    case 'NOTIFICATION_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'NOTIFICATION_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case 'PROFILE_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: action.payload.user_detail,
        isFetching: false,
        isError: false,
      };
    case 'PROFILE_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'PROFILE_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case 'UPLOAD_IMAGE_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: action.payload.user,
      };
    case 'UPDATE_PROFILE_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: action.payload.user,
      };
    case 'LOGIN_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: action.payload.user,
      };
    case 'LOGOUT_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        noti: {},
        response: {},
        isFetching: false,
        isError: false,
      };
    case 'RESET_ALL_LOADING':
      return {
        ...state,
        isFetching: false,
        isError: false,
      };

    default:
      return state;
  }
}
