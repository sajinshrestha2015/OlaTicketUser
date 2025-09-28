let initialState = {
  response: {},
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case 'EVENT_DETAIL_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: action.payload,
        isFetching: false,
        isError: false,
      };
    case 'EVENT_DETAIL_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'EVENT_DETAIL_FETCHING_DATA_ATTEMPT':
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
