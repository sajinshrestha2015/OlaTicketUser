import React, {useState, useRef, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  BackHandler,
  Linking,
  Share,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';

import moment from 'moment';
import {allActions} from '../../../redux/AllAction';
import {useDispatch, useSelector} from 'react-redux';
import {isEmpty} from 'lodash';

const TicketDetails = ({navigation, route}) => {
  const actions = useDispatch();

  const data = route.params;
  const modalizeRef = useRef(null);

  const openShareToMedia = () => {
    //TODO link to download
    Share.share({
      title: data?.event_info.title,
      message:
        'Please check the detail of your ticket of the event ' +
        data?.event_info.title +
        ' URL: ' +
        data?.event_info?.download_url,
    })
      .then(res => {
        console.log(res);
      })
      .catch(err => {
        err && console.log(err);
      });
  };
  const detailsInfo = (title, value) => {
    return (
      <View style={styles.styleF}>
        <View style={styles.styleF1}>
          <Text style={styles.styleTxtF}>{title}</Text>
        </View>
        <Text style={styles.styleTxtF}>:</Text>

        <View style={styles.styleF2}>
          <Text style={styles.styleTxtF1}>{value}</Text>
        </View>
      </View>
    );
  };
  useEffect(() => {
    const bh = BackHandler.addEventListener('hardwareBackPress', () => {
      return navigation.isFocused();
    });
    return () => {
      bh.remove();
    };
  }, []);
  const [loading, setLoading] = useState(false);

  const detailsInfo1 = (title, value) => {
    return (
      <View style={styles.styleF}>
        <View style={styles.styleF1}>
          <Text style={styles.styleTxtF}>{title}</Text>
        </View>

        <View style={styles.styleF2}>
          <Text style={styles.styleTxtF1}>{value}</Text>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.styleHeader}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          {/* <Image
            resizeMode="contain"
            source={allImage.back}
            style={styles.styleImg}
          /> */}
        </TouchableOpacity>

        <Text style={styles.styleHeaderTxt}>Ticket</Text>
        <View style={styles.styleHeader1}>
          <TouchableOpacity
            onPress={() => {
              //TODO Download
              Linking.openURL(data?.event_info?.download_url);
            }}>
            {/* <Image
              resizeMode="contain"
              source={allImage.download}
              style={styles.styleImg}
            /> */}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => openShareToMedia()}>
            <Image
              resizeMode="contain"
              source={allImage.share}
              style={styles.styleImg}
            />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container2}>
          <Text
            style={[
              styles.styleTxt,
              {fontSize: wp(5), fontWeight: 'bold', color: allColor.darkGrey},
            ]}>
            {data?.event_info.title}
          </Text>
        </View>
        <Image
          source={{uri: data?.event_info.image_url}}
          style={styles.styleImg1}
        />

        <View style={styles.container1}>
          {detailsInfo('Organizer', data?.event_info.organizer)}
          {detailsInfo('For more information contact', data?.event_info.email)}

          {detailsInfo(
            'Date',
            moment(data?.event_info.start).utc().local().format('DD MMM, YYYY'),
          )}
          {detailsInfo('Venue', data?.event_info.venue)}
          {detailsInfo(
            'Time',
            moment(data?.event_info.start).utc().local().format('hh:mm A'),
          )}
        </View>
        <View style={styles.container3}>
          {detailsInfo1('No. of Selected Ticket', data.total_ticket)}
          {!isEmpty(data.coupon_code) &&
            detailsInfo1('Coupon Code', data.coupon_code)}
          {detailsInfo1('Total', '$' + parseFloat(data.payed_amt).toFixed(2))}
        </View>

        <View style={styles.container4}>
          <View style={styles.container5}>
            <TouchableOpacity
              onPress={() => {
                setLoading(true);

                actions(
                  allActions(null, {
                    method: 'get',
                    endPoint:
                      'api/qr-generate/' + data.id + '?booking_id=' + data.id,
                    attempt: 'HISTORY_DETAIL_FETCHING_DATA_ATTEMPT',
                    success: 'HISTORY_DETAIL_FETCHING_DATA_SUCCESS',
                    failure: 'HISTORY_DETAIL_FETCHING_DATA_FAILURE',
                    navigateTo: null,
                    saveBearerToken: false,
                    successInternalState: res => {
                      setLoading(false);
                      navigation.navigate('QrCode', res);
                    },
                    failureInternalState: () => {
                      setLoading(false);
                      console.log('adf');
                    },
                    multipartFormData: false,
                  }),
                );
              }}
              style={styles.container6}>
              <Text style={styles.styleTxt1}>QR Code</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openShareToMedia()}>
              <Image
                resizeMode="contain"
                source={allImage.share}
                style={styles.styleImg2}
              />
            </TouchableOpacity>
          </View>
        </View>
        <CustomButton
          isLoading={loading}
          onPress={() => navigation.navigate('TabRoutes')}
          isRectangle
          text="Close"
          styleOverride={styles.containerB}
        />
      </ScrollView>
    </View>
  );
};

export default TicketDetails;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  styleHeader: {
    height: hp(10),
    width: wp(100),
    paddingHorizontal: wp(4),
    ...globalStyle.spaceRowItem,
    backgroundColor: allColor.theme,
  },
  styleImg: {height: wp(6), width: wp(6), tintColor: 'white'},
  styleHeaderTxt: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(5),
    color: 'white',
    marginLeft: wp(10),
  },
  styleHeader1: {...globalStyle.spaceRowItem, width: wp(18)},
  container1: {
    paddingHorizontal: wp(4),
    marginTop: hp(3),
    borderBottomWidth: 1,
    borderColor: allColor.borderDarkColor,
    paddingBottom: hp(2),
  },
  container2: {
    ...globalStyle.spaceRowItem,
    marginTop: hp(2),
    marginHorizontal: wp(4),
  },
  container3: {paddingHorizontal: wp(4), marginTop: hp(2)},
  container4: {alignItems: 'center', marginTop: hp(2)},
  container5: {...globalStyle.itemInRow},
  container6: {
    height: hp(5),
    width: wp(35),
    borderWidth: 1.5,
    borderRadius: wp(6),
    borderColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(3.5),
    color: 'black',
  },
  styleTxt: {fontFamily: allFont.fontSfUiSemiBold, fontSize: wp(3.8)},
  styleImg1: {
    height: hp(24),
    width: wp(92),
    alignSelf: 'center',
    marginTop: hp(2),
  },

  styleF: {...globalStyle.itemInRow, marginTop: hp(1)},
  styleF1: {width: wp(28)},
  styleTxtF: {fontFamily: allFont.fontSfUiMedium, fontSize: wp(3.6)},
  styleF2: {width: wp(62)},
  styleTxtF1: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.6),
    textAlign: 'right',
  },
  styleImg2: {
    height: wp(6),
    width: wp(6),
    marginLeft: wp(5),
    tintColor: allColor.theme,
  },
  containerB: {marginTop: hp(5), marginBottom: hp(3)},
});
