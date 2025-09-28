import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  LogBox,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FlashMessage from 'react-native-flash-message';
import Routes from '../src/routes/index';
import {MenuProvider} from 'react-native-popup-menu';
import {enableScreens} from 'react-native-screens';
import VersionCheck from 'react-native-version-check';
import {PersistGate} from 'redux-persist/integration/react';
import {Provider} from 'react-redux';
import {persistor, store} from '../src/redux/createStore';
import {navigationRef, isReadyRef} from '../src/constants/RootNavigation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationContainer} from '@react-navigation/native';
import {isEmpty} from 'lodash';
import RNBootSplash from 'react-native-bootsplash';
// if (config.ENV == 'detox') {
LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
LogBox.ignoreAllLogs(); //Ignore all log notifications
// }

enableScreens();

const App = () => {
  const checkUpdateNeeded = async () => {
    let updateNeeded = await VersionCheck.needUpdate();
    if (!isEmpty(updateNeeded) && updateNeeded.isNeeded) {
      Alert.alert(
        'New Update Available..',
        `Please update your application to continue`,
        [
          {
            text: 'Update',
            onPress: () =>
              Linking.openURL(
                'https://play.google.com/store/apps/details?id=com.ticketbooking',
              ),
          },
        ],
        {cancelable: false},
      );
    } else {
    }
  };
  let init = async () => {
    // …do multiple async tasks
  };
  const [ftFlag, setftFlag] = useState(null);
  AsyncStorage.getItem('FTFlag').then(v => {
    setftFlag(v);
  });
  useEffect(() => {
    const latestVersion = VersionCheck.getLatestVersion().then(v =>
      console.log(v, 'VERSION CHECK LATEST'),
    );
    const currentVersion = VersionCheck.getCurrentVersion();
    console.log('currentVersion', currentVersion, latestVersion);
    checkUpdateNeeded();

    init().finally(() => {
      // without fadeout: RNBootSplash.hide()
      RNBootSplash.hide({duration: 250});
    });
  }, []);

  return (
    <MenuProvider>
      <Provider store={store}>
        <PersistGate
          loading={<ActivityIndicator size="small" color="#000" />}
          persistor={persistor}>
          <View style={{flex: 1}}>
            <SafeAreaView emulateUnlessSupported={false} style={{flex: 1}}>
              <NavigationContainer
                ref={navigationRef}
                onReady={() => {
                  isReadyRef.current = true;
                }}>
                <Routes ftFlag={ftFlag} />
                <FlashMessage position="top" />
              </NavigationContainer>
            </SafeAreaView>
          </View>
        </PersistGate>
      </Provider>
    </MenuProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
