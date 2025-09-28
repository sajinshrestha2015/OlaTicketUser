import React, {useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Wizard from '../screens/wizard/Wizard';
import Login from '../screens/login/Login';
import Register from '../screens/register/registerScreen/Register';
import Verification from '../screens/register/verification/Verification';
import RegisterDetails from '../screens/register/registerDetails/RegisterDetails';
import ForgotPassword from '../screens/forgotPassword/forgotPwScreen/ForgotPassword';
import OtpCode from '../screens/forgotPassword/otpCode/OtpCode';
import ResetPassword from '../screens/forgotPassword/resetPassword/ResetPassword';
import TabRoutes from './TabRoutes';
import HomeDetails from '../screens/home/homeDetails/HomeDetails';
import HomeViewAll from '../screens/home/homeDetails/HomeViewAll';

import MyProfile from '../screens/more/myProfile/MyProfile';
import Support from '../screens/more/support/Support';
import SupportDetails from '../screens/more/supportDetails/SupportDetails';
import NotificationScreen from '../screens/home/notification/NotificationScreen';
import AddPayment from '../screens/home/addPayment/AddPayment';
import PaymentDetails from '../screens/home/paymentDetails/PaymentDetails';
import TicketDetails from '../screens/home/ticketDetails/TicketDetails';
import QrCode from '../screens/home/qrCode/QrCode';
import ConfirmBook from '../screens/home/confirmBook/ConfirmBook';
import HistoryDetails from '../screens/history/HistoryDetails/HistoryDetails';
import {useDispatch, useSelector} from 'react-redux';
import {handleNotification} from '../functions/PushNotificationFunctions';
import {allActions} from '../redux/AllAction';
import BuyTicket from '../screens/home/buyTicket/BuyTicket';
import BookingPreview from '../screens/home/bookingPreview/BookingPreview';
import PaymentMethod from '../screens/home/paymentMethod/PaymentMethod';
import PaymentForm from '../screens/home/paymentForm/PaymentForm';

const Stack = createStackNavigator();

const MyStack = props => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {};
  });
  useEffect(() => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint: '/api/site-detail',
        attempt: 'SITE_SETTING_FETCHING_DATA_ATTEMPT',
        success: 'SITE_SETTING_FETCHING_DATA_SUCCESS',
        failure: 'SITE_SETTING_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: () => console.log('hello'),
        failureInternalState: () => console.log('adf'),
        multipartFormData: false,
      }),
    );
    handleNotification(props, actions, store);
  }, []);
  return (
    <Stack.Navigator
      // initialRouteName="TicketDetails"
      screenOptions={{headerShown: false, gestureEnabled: false}}>
      <Stack.Screen name="Wizard" component={Wizard} />

      <Stack.Screen name="Login" component={Login} />

      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Verification" component={Verification} />
      <Stack.Screen name="RegisterDetails" component={RegisterDetails} />

      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="OtpCode" component={OtpCode} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />

      <Stack.Screen
        name="TabRoutes"
        options={{headerShown: false}}
        component={TabRoutes}
      />

      <Stack.Screen name="HomeDetails" component={HomeDetails} />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
      <Stack.Screen name="AddPayment" component={AddPayment} />
      <Stack.Screen name="PaymentDetails" component={PaymentDetails} />
      <Stack.Screen name="TicketDetails" component={TicketDetails} />
      <Stack.Screen name="QrCode" component={QrCode} />
      <Stack.Screen name="ConfirmBook" component={ConfirmBook} />
      <Stack.Screen name="ViewAll" component={HomeViewAll} />

      <Stack.Screen name="HistoryDetails" component={HistoryDetails} />

      <Stack.Screen name="MyProfile" component={MyProfile} />
      <Stack.Screen name="Support" component={Support} />
      <Stack.Screen name="SupportDetails" component={SupportDetails} />

      <Stack.Screen name="BuyTicket" component={BuyTicket} />
      <Stack.Screen name="BookingPreview" component={BookingPreview} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethod} />
      <Stack.Screen name="PaymentForm" component={PaymentForm} />
    </Stack.Navigator>
  );
};

export default MyStack;
