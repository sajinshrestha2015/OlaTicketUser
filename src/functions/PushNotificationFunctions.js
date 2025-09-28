import messaging, {firebase} from '@react-native-firebase/messaging';
import {Platform} from 'react-native';
import PushNotification from 'react-native-push-notification';
import {allActions} from '../redux/AllAction';
import {store as STORE} from '../redux/createStore';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
const localNotification = (remoteMessage, dispatch) => {
  console.warn('ASdfadsfasd', remoteMessage);
  //developer.onlineticketing@gmail.com
  if (Platform.OS == 'android') {
    PushNotification.localNotification({
      channelId: 'fcm_fallback_notification_channel', // (required)
      channelName: 'My channel',
      //... You can use all the options from localNotifications
      message: remoteMessage.notification.body, // (required)
      title: remoteMessage.notification.title,
    });
  } else {
    PushNotificationIOS.addNotificationRequest({
      id: remoteMessage.messageId,
      body: remoteMessage.notification.body,
      title: remoteMessage.notification.title,
    });
  }
};
const createChannel = () => {
  PushNotification.createChannel(
    {
      channelId: 'fcm_fallback_notification_channel', // (required)
      channelName: 'My channel', // (required)
      channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
      soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
      importance: 4, // (optional) default: 4. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    },
    created => console.log(`createChannel returned '${created}'`),
  );
};
export const handleNotification = async (props, actions, store) => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  console.log(enabled, 'Notification Permission');
  if (enabled) {
    createChannel();
    messaging()
      .getToken()
      .then(token => {
        console.log('FCM token', token);
        const payload = {
          token: token,
          os: Platform.OS,
        };
        actions({
          payload,
          type: 'SAVE_TOKEN_FCM',
        });
      })
      .catch(e => console.log('notification get token error', e));
    // await messaging().registerDeviceForRemoteMessages();

    messaging().onNotificationOpenedApp(async remoteMessage => {
      console.log(remoteMessage, 'onNotificationOpenedApp');
      if (remoteMessage.data.redirectDto != null) {
        const data = JSON.parse(remoteMessage.data.redirectDto);
        const store = STORE.getState();
        console.log('remoteMessagedata', remoteMessage);
        // localNotification(remoteMessage, actions, store);
        // actions(
        //   allActions(
        //     {...data, ...store.request.trip},
        //     {
        //       attempt: 'TRIP_RECEIVED',
        //     },
        //   ),
        // );
      }
    });
    messaging().getInitialNotification(async remoteMessage => {
      console.log(remoteMessage, 'getInitialNotification');
    });
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log(remoteMessage, 'setBackgroundMessageHandler');
      if (remoteMessage.data.redirectDto != null) {
        const data = JSON.parse(remoteMessage.data.redirectDto);
        const store = STORE.getState();
        console.log('remoteMessagedata', remoteMessage);
        // localNotification(remoteMessage, actions, store);
        // actions(
        //   allActions(
        //     {...data, ...store.request.trip},
        //     {
        //       attempt: 'TRIP_RECEIVED',
        //     },
        //   ),
        // );
      }
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        console.log(remoteMessage, 'getInitialNotification');
      });
    messaging().onMessage(remoteMessage => {
      console.log(remoteMessage, 'remoteMessages');
      if (remoteMessage.data.redirectDto != null) {
        const data = JSON.parse(remoteMessage.data.redirectDto);
        const store = STORE.getState();
        console.log('remoteMessagedata', data, store);

        // actions(
        //   allActions(
        //     {...store.request.trip, ...data},
        //     {
        //       attempt: 'TRIP_RECEIVED',
        //     },
        //   ),
        // );
      } else {
        console.log(remoteMessage, 'remoteMessages');
        localNotification(remoteMessage, actions, store);
      }
    });
  }
};
