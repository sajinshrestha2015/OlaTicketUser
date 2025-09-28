let initialState = {
  response: {
    support: {},
  },
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case 'LIST_SUPPORT_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: action.payload,
        response: {
          ...action.payload,
          support: {
            ...action?.payload?.support,
            data:
              action?.payload?.support?.current_page == 1
                ? action?.payload?.support?.data
                : [
                    ...state?.response?.support?.data,
                    ...action?.payload?.support?.data,
                  ],
          },
        },
        isFetching: false,
        isError: false,
      };
    case 'LIST_SUPPORT_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'LIST_SUPPORT_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
        isError: false,
      };

    case 'LOGOUT_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        response: {
          support: {},
        },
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
