import {combineReducers} from 'redux';
import TabRoutes from '../routes/Reducer';
import History from '../screens/history/historyScreen/Reducer';
import HomeDetails from '../screens/home/homeDetails/Reducer';
import HomeScreen from '../screens/home/homeScreen/Reducer';
import Login from '../screens/login/Reducer';
import MyProfile from '../screens/more/myProfile/Reducer';
import Support from '../screens/more/support/Reducer';

const rootReducer = combineReducers({
  blank: (state = null) => state,
  login: Login,
  dashboard: HomeScreen,
  event: HomeDetails,
  history: History,
  profile: MyProfile,
  support: Support,
  site: TabRoutes,
});

export default rootReducer;
