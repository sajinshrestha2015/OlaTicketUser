import React, {useEffect, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import HeaderTop from '../../../component/header/HeaderTop';
import QRCode from 'react-native-qrcode-svg';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import Swiper from 'react-native-swiper';

const QrCode = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {history: state.history};
  });
  const loadData = () => {
    // actions(
    //   allActions(null, {
    //     method: 'get',
    //     endPoint:
    //       'api/qr-generate/' +
    //       item.booking_id +
    //       '?booking_id=' +
    //       item.booking_id,
    //     attempt: 'QR_DETAIL_FETCHING_DATA_ATTEMPT',
    //     success: 'QR_DETAIL_FETCHING_DATA_SUCCESS',
    //     failure: 'QR_DETAIL_FETCHING_DATA_FAILURE',
    //     navigateTo: null,
    //     saveBearerToken: false,
    //     successInternalState: res => {
    //       navigation.navigate('QrCode', res);
    //     },
    //     failureInternalState: () => console.log('adf'),
    //     multipartFormData: false,
    //   }),
    // );
  };
  useEffect(() => loadData(), []);
  return (
    <View style={styles.container}>
      <HeaderTop
        text="Scan QR Code"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />

      <Swiper horizontal={false}>
        {route.params?.qr?.map((v, i) => (
          <View
            style={{
              width: wp(100),
              height: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}>
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Image
                source={{uri: v?.url}}
                style={{
                  width: wp(50),
                  height: wp(50),
                }}
              />
              {v.status != 'booked' && (
                <View style={{position: 'absolute'}}>
                  <Text
                    style={{
                      fontSize: wp(15),
                      fontWeight: 'bold',
                      color: allColor.errorData,
                      textTransform: 'uppercase',
                      borderWidth: 4,
                      borderColor: allColor.errorData,
                      padding: wp(2),
                      borderRadius: wp(2),
                      transform: [{rotateX: '0deg'}, {rotateZ: '20deg'}],
                    }}>
                    Scanned
                  </Text>
                </View>
              )}
            </View>
            <View>
              <Text style={styles.styleTxt}>{`${i + 1} of ${
                route.params?.qr?.length
              }`}</Text>
            </View>
          </View>
        ))}
      </Swiper>
    </View>
  );
};

export default QrCode;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {...globalStyle.itemInCenter, marginTop: hp(10)},
  styleTxt: {
    fontFamily: allFont.fontSfUiSemiBold,
    marginTop: hp(5),
    fontSize: wp(4),
  },
});
