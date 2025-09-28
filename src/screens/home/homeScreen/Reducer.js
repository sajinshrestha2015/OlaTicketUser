let initialState = {
  category: {
    categories: [],
  },
  categoryData: {},
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case 'CATEGORY_FETCHING_DATA_SUCCESS':
      return {
        ...state,
        category: action.payload,
        isFetching: false,
        isError: false,
      };
    case 'CATEGORY_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'CATEGORY_FETCHING_DATA_ATTEMPT':
      return {
        ...state,
        isFetching: true,
        isError: false,
      };

    case 'VIEW_CATEGORY_WISE_FETCHING_DATA_SUCCESS':
      return {
        ...state,

        categoryData: {
          ...action.payload,
          data:
            action.payload.current_page == 1
              ? action.payload.data
              : [...state.categoryData.data, ...action.payload.data],
        },

        isFetching: false,
        isError: false,
      };
    case 'VIEW_CATEGORY_WISE_FETCHING_DATA_FAILURE':
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case 'VIEW_CATEGORY_WISE_FETCHING_DATA_ATTEMPT':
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
