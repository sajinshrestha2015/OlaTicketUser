import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  Keyboard,
  Touchable,
  TouchableOpacity,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {isEmpty} from 'lodash';
import {allActions} from '../../../redux/AllAction';

const ConfirmBook = ({navigation, route}) => {
  console.log('route.params', route.params);
  const actions = useDispatch();
  const store = useSelector(state => {
    return {event: state.event};
  });
  const event_detail = store.event.response.event_detail;
  const user = store.event.response.user;
  const [discountData, setDiscountData] = useState({
    coupon_code: null,
    discount_amount: '0',
    event_id: event_detail.id,
    payable_amount:
      event_detail.ticket_info.price * route?.params?.selectTicketNumber?.value,
    price:
      event_detail.ticket_info.price * route?.params?.selectTicketNumber?.value,
    total_ticket: route?.params?.selectTicketNumber?.value,
    user_id: user.id,
  });
  const totalPrice =
    event_detail.ticket_info.price * route?.params?.selectTicketNumber?.value -
    parseFloat(discountData.discount_amount);
  const [formData, setFormData] = useState({
    event_id: event_detail.id,
    user_id: user.id,
    total_ticket: route?.params?.selectTicketNumber?.value,
    price: totalPrice,
    coupon_code: '',
  });
  const [errorData, setErrorData] = useState({
    event_id: false,
    user_id: false,
    total_ticket: false,
    price: false,
    coupon_code: false,
  });

  const [btnVisible, setBtnVisible] = useState(true);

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
    setDiscountData({
      coupon_code: null,
      discount_amount: '0',
      event_id: event_detail.id,
      payable_amount:
        event_detail.ticket_info.price *
        route?.params?.selectTicketNumber?.value,
      price:
        event_detail.ticket_info.price *
        route?.params?.selectTicketNumber?.value,
      total_ticket: route?.params?.selectTicketNumber?.value,
      user_id: user.id,
    });
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setBtnVisible(false); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setBtnVisible(true); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const [loading, setLoading] = useState(false);

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView>
        <HeaderTop
          text="Confirm"
          backArrow={allImage.back}
          onPress={() => navigation.goBack(null)}
        />
        <View style={styles.container1}>
          <Image
            source={{uri: event_detail.image_url}}
            style={styles.styleImg}
          />
          <View style={styles.container2}>
            {detailsInfo('Organizer', event_detail.title)}
            {detailsInfo(
              'Date',
              moment(event_detail.start).utc().local().format('DD MMM, YYYY'),
            )}
            {detailsInfo('Venue', event_detail.venue)}
            {detailsInfo(
              'Time',
              moment(event_detail.start).utc().local().format('hh:mm A'),
            )}

            {discountData.coupon_code !== null &&
              detailsInfo(
                'Actual Price ',
                '$' +
                  (route?.params?.selectTicketNumber?.value *
                    event_detail.ticket_info.price +
                    ' for ' +
                    route?.params?.selectTicketNumber?.value +
                    ' tickets'),
              )}
            {discountData.coupon_code !== null &&
              detailsInfo('Discount', '$' + discountData.discount_amount)}
            {detailsInfo(
              'Payable Price',
              '$' +
                (totalPrice +
                  ' for ' +
                  route?.params?.selectTicketNumber?.value +
                  ' tickets'),
            )}
          </View>

          <Text style={styles.styleTxt1}>Coupon Code</Text>
          {discountData.coupon_code != null ? (
            <View
              style={[
                styles.styleTxtInput1,
                {
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                },
              ]}>
              <Text style={[{flex: 1, borderWidth: 0}]}>
                {discountData.coupon_code}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setDiscountData({
                    coupon_code: null,
                    discount_amount: '0',
                    event_id: event_detail.id,
                    payable_amount:
                      event_detail.ticket_info.price *
                      route?.params?.selectTicketNumber?.value,
                    price:
                      event_detail.ticket_info.price *
                      route?.params?.selectTicketNumber?.value,
                    total_ticket: route?.params?.selectTicketNumber?.value,
                    user_id: user.id,
                  });
                  setFormData({
                    ...formData,
                    coupon_code: '',
                  });
                }}>
                <Image
                  style={{width: wp(5), height: wp(5)}}
                  source={allImage.close}></Image>
              </TouchableOpacity>
            </View>
          ) : (
            <TextInput
              placeholder="Have a code? Enter it here..."
              style={styles.styleTxtInput1}
              value={formData.coupon_code}
              onChangeText={coupon_code => {
                setFormData({...formData, coupon_code});
                setErrorData({...errorData, coupon_code: false});
              }}
              error={errorData.coupon_code}
              // onSubmitEditing={coupon_code => {
              //   if (!isEmpty(formData.coupon_code.trim())) {
              //     setLoading(true);
              //     actions(
              //       allActions(formData, {
              //         method: 'post',
              //         endPoint: 'api/event-booking',
              //         attempt: 'EVENT_BOOKING_FETCHING_DATA_ATTEMPT',
              //         success: 'EVENT_BOOKING_FETCHING_DATA_SUCCESS',
              //         failure: 'EVENT_BOOKING_FETCHING_DATA_FAILURE',
              //         navigateTo: null,
              //         saveBearerToken: false,
              //         successInternalState: res => {
              //           setLoading(false);
              //           setDiscountData(res.booking_detail);
              //         },
              //         failureInternalState: () => {
              //           setFormData({
              //             ...formData,
              //             coupon_code: '',
              //           });
              //           setLoading(false);
              //           console.log('adf');
              //         },
              //         multipartFormData: false,
              //       }),
              //     );
              //   }
              //   setErrorData({
              //     ...errorData,
              //     coupon_code: false,
              //   });
              // }}
              onBlur={coupon_code => {
                if (!isEmpty(formData.coupon_code.trim())) {
                  setLoading(true);
                  actions(
                    allActions(formData, {
                      method: 'post',
                      endPoint: 'api/event-booking',
                      attempt: 'EVENT_BOOKING_FETCHING_DATA_ATTEMPT',
                      success: 'EVENT_BOOKING_FETCHING_DATA_SUCCESS',
                      failure: 'EVENT_BOOKING_FETCHING_DATA_FAILURE',
                      navigateTo: null,
                      saveBearerToken: false,
                      successInternalState: res => {
                        setLoading(false);
                        setDiscountData(res.booking_detail);
                      },
                      failureInternalState: () => {
                        setFormData({
                          ...formData,
                          coupon_code: '',
                        });
                        setLoading(false);
                        console.log('adf');
                      },
                      multipartFormData: false,
                    }),
                  );
                }
                setErrorData({
                  ...errorData,
                  coupon_code: false,
                });
              }}
            />
          )}
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={styles.containerB}>
          <CustomButton
            isLoading={loading}
            isRectangle
            text={`Continue ($${totalPrice})`}
            onPress={() => {
              navigation.navigate('AddPayment', {
                event_id: event_detail.id,
                user_id: user.id,
                total_ticket: route.params?.selectTicketNumber?.value,
                date: moment(event_detail.start)
                  .utc()
                  .local()
                  .format('YYYY-MM-DD'),
                coupon_code: discountData.coupon_code,
                price: totalPrice,
                payable_amount: totalPrice,
                transactionId: '',
                paymentMethod: '',
                receiptUrl: '',
              });
            }}
          />
        </View>
      )}
    </View>
  );
};

export default ConfirmBook;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  styleImg: {
    height: hp(25),
    width: wp(92),
  },

  styleF: {...globalStyle.itemInRow, marginTop: hp(1)},
  styleF1: {width: wp(28)},
  styleTxtF: {fontFamily: allFont.fontSfUiMedium, fontSize: wp(3.6)},
  styleF2: {width: wp(62), paddingLeft: wp(4)},
  styleTxtF1: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.6),
    textAlign: 'left',
  },
  container1: {marginHorizontal: wp(4), marginTop: hp(2)},
  container2: {marginTop: hp(3)},
  container3: {
    marginTop: hp(3),
    width: wp(45),
    borderRadius: wp(2),
    height: hp(5.5),
    alignSelf: 'center',
  },
  styleTxt: {fontSize: wp(3.4)},
  containerB: {...globalStyle.itemInBottom},
  styleTxt1: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.8),
    marginTop: hp(4),
  },
  styleTxtInput1: {...globalStyle.txtInputStyle, marginVertical: hp(4)},
});
