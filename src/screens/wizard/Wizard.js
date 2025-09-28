import React, {useEffect, useRef, useState} from 'react';
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Swiper from 'react-native-swiper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allImage, allFont, allColor, globalStyle} from '../../constants';
import CustomButton from '../../component/button/CustomButton';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../redux/AllAction';

const swiperData = [
  {
    image: allImage.wizImg,
    heading: 'Ticket booking made\n easy',
    text: 'Book a ticket online of popular events, movies and more...',
  },
  {
    image: allImage.events,
    heading: 'Stay Updated',
    text: 'Stay updated with the upcoming events and more...',
  },
];

const Wizard = ({navigation}) => {
  const swiperRef = useRef();
  const actions = useDispatch();
  const store = useSelector(state => {
    return {blank: state.blank};
  });
  useEffect(() => {
    actions(
      allActions(null, {
        attempt: 'RESET_ALL_LOADING',
        success: 'RESET_ALL_LOADING_SUCCESS',
        failure: 'RESET_ALL_LOADING_FAILURE',
        successInternalState: () => {
          navigation.navigate('TabRoutes');
        },
        failureInternalState: () => {
          navigation.navigate('TabRoutes');
        },
      }),
    );
  }, []);
  return (
    <View style={styles.container}>
      <Swiper
        loop={false}
        ref={swiperRef}
        activeDotStyle={styles.styleActiveDot}
        dotStyle={styles.styleDot}>
        {swiperData.map((item, index) => {
          return (
            <View key={index} style={{}}>
              {index === 0 && (
                <TouchableOpacity
                  onPress={() => navigation.navigate('Login')}
                  style={styles.container1}>
                  <Text style={styles.styleTxt}>Skip</Text>
                  <Image
                    resizeMode="contain"
                    source={allImage.skipArrow}
                    style={styles.styleImg}
                  />
                </TouchableOpacity>
              )}

              <View style={styles.styleSwiper}>
                <View style={{}}>
                  <Image
                    resizeMode="contain"
                    style={styles.styleSwiperImg}
                    source={item.image}
                  />

                  <View
                    style={{
                      alignItems: 'center',
                      marginHorizontal: wp(5),
                      marginTop: hp(2),
                    }}>
                    <Text style={styles.styleSwiperTxt1}>{item.heading}</Text>
                    <Text style={styles.styleSwiperTxt2}>{item.text}</Text>
                  </View>
                </View>
                {index === 1 && (
                  <CustomButton
                    onPress={() => navigation.navigate('Login')}
                    styleOverride={styles.styleSwiper1}
                    isRectangle
                    text="Get Started"
                  />
                )}
              </View>
            </View>
          );
        })}
      </Swiper>

      {/* <CustomButton
        styleOverride={{
          position: 'absolute',
          bottom: hp(8),
          width: wp(70),
          height: hp(5.5),
          borderRadius: wp(6),
        }}
        isRectangle
        text="Get Started"
      /> */}
    </View>
  );
};

export default Wizard;

const styles = StyleSheet.create({
  container: {
    ...globalStyle.globalBackground,
  },
  container1: {
    ...globalStyle.itemInRow,
    justifyContent: 'flex-end',
    marginTop: hp(4),
    marginRight: wp(4),
  },
  styleTxt: {
    color: allColor.theme,
    fontFamily: allFont.fontSfUiMedium,
  },
  styleImg: {height: wp(4), width: wp(4), marginLeft: wp(2)},

  styleActiveDot: {
    backgroundColor: allColor.theme,
    height: wp(2),
    width: wp(12),
    borderRadius: wp(2.5),
  },
  styleDot: {
    height: wp(2),
    width: wp(12),
    borderRadius: wp(2.5),
    backgroundColor: allColor.lightGrey,
  },

  styleSwiperTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(5.7),
    marginTop: hp(8),
    textAlign: 'center',
  },
  styleSwiperTxt2: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.5),
    marginTop: hp(3),
    textAlign: 'center',
  },
  styleSwiper: {
    ...globalStyle.itemInCenter,
    marginTop: hp(15),
  },
  styleSwiper1: {
    width: wp(70),

    height: hp(5.5),
    borderRadius: wp(6),
    marginTop: hp(15),
  },

  styleSwiperImg: {height: hp(28), width: wp(100)},
});
