let initialState = {
  response: {
    data: {
      contact: '',
      privacy_policy_url: 'http://eventsmanager.ausnep.com/privacy-policies',
      terms_conditions_url:
        'http://eventsmanager.ausnep.com/terms-and-conditions',
    },
  },
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case 'SITE_SETTING_FETCHING_DATA_SUCCESS':
      console.log(action);
      return {
        ...state,
        response: action.payload,
        isFetching: false,
        isError: false,
      };
    case 'SITE_SETTING_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'SITE_SETTING_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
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
