let initialState = {
  response: {
    data: {},
  },
  detail: {},
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case 'HISTORY_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: {
          ...action.payload,
          data: {
            ...action.payload.data,
            data:
              action?.payload?.data?.current_page == 1
                ? action?.payload?.data?.data
                : [...state.response.data.data, ...action?.payload?.data?.data],
          },
        },
        isFetching: false,
        isError: false,
      };
    case 'HISTORY_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'HISTORY_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case 'HISTORY_DETAIL_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        detail: action.payload,
        isFetching: false,
        isError: false,
      };
    case 'HISTORY_DETAIL_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'HISTORY_DETAIL_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case 'LOGOUT_FETCHING_DATA_SUCCESS':
      return {
        response: {
          data: {},
        },
        detail: {},
        isFetching: false,
        isError: false,
      };

    case 'LOGOUT_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: {
          data: {},
        },
        detail: {},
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
