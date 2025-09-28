import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import Slider from 'react-native-slide-to-unlock';
import moment from 'moment';

const BookingPreview = ({navigation, route}) => {
  const data = route.params;
  return (
    <View style={styles.styleBg}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.container1}
            onPress={() => navigation.goBack(null)}>
            <Image
              resizeMode="contain"
              source={allImage.back}
              style={styles.styleImg}
            />
          </TouchableOpacity>

          <Text style={styles.styleTxt2}>Booking Preview</Text>

          <View style={styles.container2}>
            <Image
              source={{uri: data?.event_detail?.image_url}}
              style={styles.styleImg1}
            />

            <Text style={styles.styleTxt2}>{data?.event_detail?.title}</Text>
            <Text style={styles.styleTxt}>
              by {data?.event_detail?.organizer}
            </Text>

            <View style={styles.styleBorder} />

            <View>
              <Text style={styles.styleTxt}>Location</Text>
              <Text style={styles.styleTxt1}>{data?.event_detail?.venue}</Text>

              <View style={styles.container3}>
                <View style={styles.container4}>
                  <Text style={styles.styleTxt}>Name</Text>
                  <Text style={styles.styleTxt1}>
                    {data?.event_detail?.organizer}
                  </Text>
                </View>
                <View style={styles.container4}>
                  <Text style={styles.styleTxt}>Time</Text>
                  <Text style={styles.styleTxt1}>
                    {moment
                      .utc(data?.event_detail?.start, 'YYYY-MM-DD HH:mm:ss')
                      .local()
                      .format('HH:mm')}{' '}
                    Onwards
                  </Text>
                </View>
              </View>
              <Text style={[styles.styleTxt, {marginTop: hp(2)}]}>Date</Text>
              <Text style={styles.styleTxt1}>
                {moment
                  .utc(data?.event_detail?.start, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('DD MMM, YYYY')}{' '}
              </Text>
            </View>

            <View style={styles.styleBorder} />
          </View>
        </View>
      </ScrollView>

      <Slider
        //childrenContainer={{backgroundColor: 'red'}}
        onEndReached={() => {
          navigation.navigate('AddPayment', {
            card: {
              name: '',
              number: '',
              expiry: '',
              month: '',
              year: '',
              cvc: '',
            },
            discount_amount: data?.booking_detail?.discount_amount,
            payable_amount: data?.booking_detail?.payable_amount,
            event_id: data?.event_detail?.id,
            coupon_code: data?.booking_detail?.coupon_code,
            ticket_detail: data?.booking_detail?.ticket_detail,
            booking_ticket: data?.booking_detail?.booking_ticket.map(v => v.id),
            total_ticket: data?.booking_detail?.total_ticket,
            price: data?.booking_detail['sub_total'],
            gst_amt: data?.booking_detail?.gst_amt,
            payed_amt: data?.booking_detail?.payable_amount,
            date: moment(data?.event_detail?.start)
              .utc()
              .local()
              .format('YYYY-MM-DD'),

            user_id: data?.user?.id,
            transactionId: '',
            paymentMethod: '',
            receiptUrl: '',
          });
        }}
        containerStyle={styles.styleSwiper}
        sliderElement={
          <View style={styles.styleSwiperElement}>
            <Image
              source={allImage.RightArrow}
              style={{height: wp(4), width: wp(4), tintColor: 'white'}}
            />
          </View>
        }>
        <Text style={styles.styleSwiperTxt}>{'Swipe to Checkout'}</Text>
      </Slider>
    </View>
  );
};

export default BookingPreview;

const styles = StyleSheet.create({
  styleBg: {flex: 1, backgroundColor: '#F7F9FC'},
  container: {marginTop: hp(3), paddingHorizontal: wp(4)},
  container1: {
    height: wp(12),
    width: wp(12),
    borderRadius: wp(2),
    backgroundColor: 'white',
    ...globalStyle.itemInCenter,
  },
  styleImg: {height: wp(4), width: wp(4)},
  styleTxt: {
    fontFamily: allFont.fontSfUiMedium,
    color: '#6B788E',
    fontSize: wp(3.8),
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(3.8),
  },
  styleTxt2: {
    marginTop: hp(2),
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(5.5),
  },
  container2: {
    marginTop: hp(2),
    paddingVertical: hp(3),
    paddingHorizontal: wp(4),
    backgroundColor: 'white',
    borderRadius: wp(5),
  },
  styleImg1: {height: hp(28), width: wp(84), borderRadius: wp(4)},
  styleSwiper: {
    marginTop: hp(2),
    backgroundColor: 'white',
    borderRadius: wp(10),
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    width: wp(88),
    marginHorizontal: wp(4),
    height: hp(8),
    borderWidth: 1,
    borderColor: allColor.theme,
  },
  styleSwiperElement: {
    height: wp(12),
    width: wp(12),
    borderRadius: wp(12),
    backgroundColor: allColor.theme,
    marginLeft: wp(1),
    ...globalStyle.itemInCenter,
  },
  styleSwiperTxt: {
    color: 'black',
    fontSize: wp(3.5),
    fontFamily: allFont.regular,
  },
  styleBorder: {
    marginVertical: hp(3),
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    borderStyle: 'dashed',
  },
  container3: {marginTop: hp(2), ...globalStyle.spaceRowItem},
  container4: {width: wp(40)},
});
