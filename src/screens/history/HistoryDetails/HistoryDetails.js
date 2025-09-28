import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  FlatList,
  View,
  TouchableOpacity,
  Modal,
  ScrollView,
  Share,
  Linking,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import {useDispatch, useSelector} from 'react-redux';
import {removeTags} from '../../../functions/HelperFunction';
import moment from 'moment';
import {allActions} from '../../../redux/AllAction';
import {isEmpty} from 'lodash';

const HistoryDetails = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {history: state.history};
  });
  const [item, setItem] = useState(route.params);
  const [isReadMore, setIsReadMore] = useState(false);
  const openShareToMedia = () => {
    //TODO link to download
    Share.share({
      title: item?.booking_info?.event_info?.title,
      message:
        'Please check the detail of your ticket of the event ' +
        item?.booking_info?.event_info?.title +
        ' URL: ' +
        item?.booking_info?.event_info?.download_url,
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

  return (
    <View style={styles.container}>
      <HeaderTop
        text="Event"
        backArrow={allImage.back}
        onPress1={() =>
          Linking.openURL(item?.booking_info?.event_info?.download_url)
        }
        rightImg={allImage.download}
        onPress={() => navigation.goBack(null)}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container1}>
          <Image
            source={{uri: item?.booking_info?.event_info?.image_url}}
            style={styles.styleImg}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text style={[styles.styleTxt1, {flex: 1}]}>
              {item?.booking_info?.event_info?.title}
            </Text>
            <TouchableOpacity
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                padding: wp(3),
              }}
              onPress={() => openShareToMedia()}>
              <Image
                resizeMode="contain"
                source={allImage.share}
                style={styles.styleImg2}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.styleTxt2}>
            {removeTags(item?.booking_info?.event_info?.detail)}
          </Text>
          {/* <TouchableOpacity
            onPress={() => {
              setIsReadMore(!isReadMore);
            }}>
            <Text style={styles.styleTxt3}>
              {isReadMore ? 'See Less' : 'See More'}
            </Text>
          </TouchableOpacity> */}
        </View>

        <View style={styles.container2}>
          {detailsInfo(
            'Organization Name',
            item?.booking_info?.event_info?.organizer,
          )}
          {detailsInfo('Phone Number', item?.booking_info?.event_info?.phone)}
          {detailsInfo('Email', item?.booking_info?.event_info?.email)}

          {detailsInfo(
            'Date',
            moment(item?.booking_info?.event_info?.start)
              .utc()
              .local()
              .format('DD MMM, YYYY'),
          )}
          {detailsInfo('Venue', item?.booking_info?.event_info?.venue)}
          {detailsInfo(
            'Time',
            moment(item?.booking_info?.event_info?.start)
              .utc()
              .local()
              .format('hh:mm A'),
          )}
          {detailsInfo('Selected Ticket', item?.booking_info?.total_ticket)}
          <View style={{padding: wp(4)}}>
            {item?.booking_info?.ticket_info.map(v => {
              return (
                <View
                  style={{
                    flexDirection: 'row',
                    flex: 1,
                    padding: wp(2),
                    borderWidth: 1,
                    justifyContent: 'space-between',
                    marginBottom: wp(2),
                  }}>
                  <Text style={{fontSize: wp(3.5), fontWeight: 'bold'}}>
                    {isEmpty(v?.ticket_info?.kind_info?.title)
                      ? 'FREE'
                      : v?.ticket_info?.kind_info?.title}
                  </Text>
                  <Text style={{fontSize: wp(3.5)}}>
                    ${v.payable_amt} for {v.total_ticket} tickets
                  </Text>
                </View>
              );
            })}
          </View>
          {!isEmpty(item?.booking_info?.event_info?.artist_info) && (
            <>
              <Text style={styles.styleTxt5}>A R T I S T (S)</Text>
              <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}>
                {typeof item?.booking_info?.event_info?.artist_info ==
                  'object' &&
                  item?.booking_info?.event_info?.artist_info.map(
                    (item, index) => (
                      <View key={index} style={styles.containerB}>
                        <Image
                          source={{uri: item.image_url}}
                          style={styles.styleImgB}
                        />
                        <Text style={styles.styleTxtB}>{item.name}</Text>
                      </View>
                    ),
                  )}
              </ScrollView>
            </>
          )}
        </View>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              actions(
                allActions(null, {
                  method: 'get',
                  endPoint:
                    'api/qr-generate/' +
                    item.booking_id +
                    '?booking_id=' +
                    item.booking_id,
                  attempt: 'QR_DETAIL_FETCHING_DATA_ATTEMPT',
                  success: 'QR_DETAIL_FETCHING_DATA_SUCCESS',
                  failure: 'QR_DETAIL_FETCHING_DATA_FAILURE',
                  navigateTo: null,
                  saveBearerToken: false,
                  successInternalState: res => {
                    navigation.navigate('QrCode', res);
                  },
                  failureInternalState: () => console.log('adf'),
                  multipartFormData: false,
                }),
              );
            }}
            style={[
              styles.container6,
              {
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}>
            <Text
              style={[
                {
                  fontFamily: allFont.fontSfUiSemiBold,
                  color: 'black',
                  fontSize: wp(3.5),
                },
              ]}>
              View QR Code
            </Text>
          </TouchableOpacity>
          {!isEmpty(item?.receipt_url) && (
            <CustomButton
              isRectangle
              onPress={() => Linking.openURL(item?.receipt_url)}
              text="View Receipt"
              styleOverride={styles.containerB}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default HistoryDetails;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4), marginTop: hp(2)},
  styleImg: {
    height: hp(28),
    width: wp(92),
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    marginTop: hp(3),
    fontSize: wp(5),
    color: 'black',
  },
  container5: {...globalStyle.itemInRow},
  styleTxt2: {
    fontFamily: allFont.fontSfUiMedium,
    marginTop: hp(2),
    fontSize: wp(3.6),
  },
  styleTxt3: {
    color: allColor.blue,
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.8),
  },
  container2: {marginHorizontal: wp(4)},
  containerB: {marginTop: hp(3), marginBottom: hp(3)},

  styleF: {...globalStyle.itemInRow, marginTop: hp(1.5)},
  styleF1: {width: wp(28), alignItems: 'flex-end', paddingRight: wp(2)},
  styleTxtF: {fontFamily: allFont.fontSfUiMedium, fontSize: wp(3.6)},
  styleF2: {
    flex: 1,
    alignItems: 'flex-start',
    width: wp(62),
    paddingLeft: wp(7),
  },
  styleTxtF1: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.6),
  },
  styleF3: {
    borderRadius: wp(2),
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
  container6: {
    height: hp(5),
    width: wp(35),
    borderWidth: 1,
    borderRadius: wp(3),
    padding: hp(1),
    ...globalStyle.itemInCenter,
    alignSelf: 'center',
  },
  styleImg2: {
    height: wp(5),
    width: wp(5),
    marginLeft: wp(5),
    tintColor: allColor.theme,
  },

  containerB: {alignItems: 'center', width: wp(35), marginTop: hp(2)},
  styleImgB: {height: wp(18), width: wp(18), borderRadius: wp(18)},
  styleTxtB: {fontFamily: allFont.fontSfUiBold, marginTop: hp(1)},
  styleTxt5: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(3.8),
    marginTop: hp(2),
    textAlign: 'center',
  },
});
