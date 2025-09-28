import React from 'react';
import {Image, Platform} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {allColor, allFont, allImage, globalStyle} from '../constants';
import HomeScreen from '../screens/home/homeScreen/HomeScreen';
import History from '../screens/history/historyScreen/History';
import More from '../screens/more/moreScreen/More';

const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      screenOptions={{tabBarVisible: true, headerShown: false}}
      tabBarOptions={{
        activeTintColor: allColor.theme,
        inactiveTintColor: 'black',
        style: {
          height: Platform.OS === 'android' ? hp(8) : hp(11),
          backgroundColor: allColor.backgroundColor,
        },
        labelStyle: {
          fontSize: wp(3),
          paddingBottom: hp(0.5),
          fontFamily: allFont.fontSfUiMedium,
          marginTop: hp(0.5),
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarTestID: 'tabroute-home-btn',
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={{
                height: wp(6),
                width: wp(6),
                marginTop: hp(1),
              }}
              source={focused ? allImage.home2 : allImage.home1}
            />
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={History}
        options={{
          tabBarTestID: 'tabroute-history-btn',
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={{
                height: wp(6),
                width: wp(6),
                marginTop: hp(1),
                tintColor: focused ? allColor.theme : 'black',
              }}
              source={allImage.history2}
            />
          ),
        }}
      />
      <Tab.Screen
        name="More"
        component={More}
        options={{
          tabBarTestID: 'tabroute-more-btn',
          tabBarIcon: ({color, focused, size}) => (
            <Image
              resizeMode="contain"
              style={{
                height: wp(6),
                width: wp(6),
                marginTop: hp(1),
              }}
              source={focused ? allImage.menu2 : allImage.menu1}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabRoutes;
