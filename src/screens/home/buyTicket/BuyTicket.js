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
  TextInput,
  RefreshControl,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useEffect} from 'react';
import {allActions} from '../../../redux/AllAction';
import {useDispatch, useSelector} from 'react-redux';
import {isEmpty} from 'lodash';
import moment from 'moment';
import {CustomAlert} from '../../../functions/HelperFunction';

const BuyTicket = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {event: state.event};
  });
  const [showCouponDiscount, setShowCouponDiscount] = useState(false);
  const [data, setData] = useState({});
  const [formData, setFormData] = useState(route.params);
  const [errorData, setErrorData] = useState({
    coupon_code: false,
  });
  const [loading, setLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const loadData = (cb = res => console.log(res), coupon = false) => {
    setLoading(true);

    actions(
      allActions(
        {
          ...formData,
          coupon_code: coupon == true ? null : formData.coupon_code,
        },
        {
          method: 'post',
          endPoint: 'api/event-booking',
          attempt: 'COUPON_CODE_FETCHING_DATA_ATTEMPT',
          success: 'COUPON_CODE_FETCHING_DATA_SUCCESS',
          failure: 'COUPON_CODE_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: false,
          successInternalState: res => {
            setLoading(false);
            if (res?.booking_detail?.payable_amount == 0 && false) {
              actions(
                allActions(
                  {
                    discount_amount: res?.booking_detail?.discount_amount,
                    payable_amount: res?.booking_detail?.payable_amount,
                    event_id: res?.event_detail?.id,
                    coupon_code: res?.booking_detail?.coupon_code,
                    ticket_detail: res?.booking_detail?.ticket_detail,
                    booking_ticket: res?.booking_detail?.booking_ticket.map(
                      v => v.id,
                    ),
                    total_ticket: res?.booking_detail?.total_ticket,
                    price: res?.booking_detail['sub_total'],
                    gst_amt: res?.booking_detail?.gst_amt,
                    payed_amt: res?.booking_detail?.payable_amount,
                    date: moment(res?.event_detail?.start)
                      .utc()
                      .local()
                      .format('YYYY-MM-DD'),

                    user_id: data?.user?.id,
                    transactionId: '',
                    paymentMethod: '',
                    receiptUrl: '',
                  },
                  {
                    method: 'post',
                    endPoint: 'api/event-booking-payment',
                    attempt: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_ATTEMPT',
                    success: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_SUCCESS',
                    failure: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_FAILURE',
                    navigateTo: null,
                    saveBearerToken: false,
                    successInternalState: res => {
                      CustomAlert('Ticket purchased successfully', 'success');
                      setLoading(false);
                      navigation.navigate(
                        'TicketDetails',
                        res.booking_payment_detail,
                      );
                    },
                    failureInternalState: () => {
                      setLoading(false);
                    },
                    multipartFormData: false,
                  },
                ),
              );
            }
            setData(res);
            setLoading(false);
            cb(res);
          },
          failureInternalState: () => {
            setLoading(false);
            console.log('adf');
          },
          multipartFormData: false,
        },
      ),
    );
  };

  const [coupon, setCoupon] = useState('');
  useEffect(() => {
    loadData();
  }, []);

  const payDetails = ({title, value, style = {}}) => {
    return (
      <View style={styles.container}>
        <Text style={[styles.txtP1, style]}>{title}</Text>
        <Text style={[styles.txtP1, style]}>{value}</Text>
      </View>
    );
  };

  return (
    <View style={styles.styleBg}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image
            resizeMode="contain"
            source={allImage.backArrow}
            style={globalStyle.styleImg5}
          />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>Buy Ticket</Text>
        <Text style={styles.headerTxt1}>
          Choose the amount of tickets you want to purchase
        </Text>
      </View>

      <KeyboardAwareScrollView
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadData}></RefreshControl>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        {!isEmpty(data?.booking_detail) && (
          <>
            <View style={styles.marginH}>
              <Text style={styles.styleTxt}>Coupon Code</Text>

              {showCouponDiscount ? (
                <View style={styles.container}>
                  <View>
                    <View style={styles.container1}>
                      <Image
                        resizeMode="contain"
                        source={allImage.discount}
                        style={[
                          globalStyle.styleImg5,
                          {tintColor: allColor.theme},
                        ]}
                      />
                      <Text style={styles.txtD}>
                        {data?.booking_detail?.coupon_code}
                      </Text>
                    </View>
                    <Text style={styles.txtD1}>Coupon Applied</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.styleBtnR}
                    onPress={() => {
                      loadData(() => setShowCouponDiscount(false), true);
                    }}>
                    <Text style={styles.txtD2}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.container}>
                  <TextInput
                    value={formData.coupon_code}
                    onChangeText={coupon_code => {
                      setFormData({...formData, coupon_code});
                      setErrorData({...errorData, coupon_code: false});
                    }}
                    error={errorData.coupon_code}
                    onSubmitEditing={coupon_code => {
                      setErrorData({
                        ...errorData,
                        coupon_code: isEmpty(formData.coupon_code),
                      });
                    }}
                    onBlur={coupon_code => {
                      setErrorData({
                        ...errorData,
                        coupon_code: isEmpty(formData.coupon_code),
                      });
                    }}
                    placeholder="Coupon Code"
                    style={styles.styleInput}
                  />
                  <CustomButton
                    onPress={() => {
                      if (!isEmpty(formData.coupon_code)) {
                        setLoading(true);

                        loadData(() =>
                          setShowCouponDiscount(formData.coupon_code),
                        );
                      }
                    }}
                    isRectangle
                    text="Apply"
                    isLoading={loading}
                    textOverride={styles.btnTxt}
                    styleOverride={styles.styleBtn}
                  />
                </View>
              )}
            </View>

            <View style={[styles.marginH, {marginTop: hp(2)}]}>
              <Text style={styles.styleTxt}>Payment Summary</Text>

              <View style={styles.styleP}>
                <View style={globalStyle.spaceRowItem}>
                  <View>
                    <Text style={styles.txtP}>TYPE</Text>
                  </View>
                  <View style={styles.styleP1}>
                    <Text style={styles.txtP}>QTY</Text>
                    <Text style={styles.txtP}>PRICE</Text>
                  </View>
                </View>
                {data?.booking_detail?.booking_ticket.map(v => (
                  <View style={styles.container}>
                    <View>
                      <Text style={styles.txtP1}>
                        {isEmpty(v?.ticket_info?.kind_info?.title)
                          ? 'FREE'
                          : v?.ticket_info?.kind_info?.title + ' ($5)'}
                      </Text>
                    </View>
                    <View style={styles.styleP1}>
                      <Text style={[styles.txtP1, {marginLeft: wp(2)}]}>
                        {v?.total_ticket}
                      </Text>
                      <Text style={styles.txtP1}>
                        ${parseFloat(v?.payable_amt).toFixed(2)}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
              {!isEmpty(data) && (
                <View>
                  {payDetails({
                    title: 'Subtotal',
                    value:
                      '$' +
                      parseFloat(data?.booking_detail['sub_total']).toFixed(2),
                  })}
                  {showCouponDiscount && (
                    <View>
                      {payDetails({
                        title: `Discount (${data?.booking_detail?.coupon_code})`,
                        value:
                          '$' +
                          parseFloat(
                            data?.booking_detail?.discount_amount,
                          ).toFixed(2),
                        style: {color: allColor.errorData},
                      })}
                    </View>
                  )}
                </View>
              )}
            </View>

            <View style={[styles.container, {paddingHorizontal: wp(4)}]}>
              <Text style={styles.txtP2}>Total</Text>
              <Text style={styles.txtP2}>
                $
                {parseFloat(
                  data?.booking_detail?.sub_total -
                    parseFloat(data?.booking_detail?.discount_amount),
                ).toFixed(2)}
              </Text>
            </View>

            {store?.event?.response?.event_detail?.service_fee > 0 && (
              <>
                <View style={[styles.marginH, {marginTop: hp(2)}]}>
                  {payDetails({
                    title: `Service charge (${store?.event?.response?.event_detail?.service_fee}%)`,
                    value:
                      '$' +
                      parseFloat(data?.booking_detail?.service_fee).toFixed(2),
                  })}
                </View>
                <View style={[styles.container, {paddingHorizontal: wp(4)}]}>
                  <Text style={styles.txtP2}>Net Total</Text>
                  <Text style={styles.txtP2}>
                    $
                    {parseFloat(data?.booking_detail?.payable_amount).toFixed(
                      2,
                    )}
                  </Text>
                </View>
              </>
            )}
            {/* <View style={[styles.marginH, {marginTop: hp(2)}]}>
              {payDetails({
                title: 'including GST of',
                value:
                  '$' + parseFloat(data?.booking_detail?.gst_amt).toFixed(2),
              })}
            </View> */}
          </>
        )}
      </KeyboardAwareScrollView>

      <View style={globalStyle.itemInBottom}>
        <CustomButton
          isLoading={checkoutLoading}
          onPress={() => {
            if (data?.booking_detail?.payable_amount == 0) {
              setCheckoutLoading(true);
              actions(
                allActions(
                  {
                    discount_amount: data?.booking_detail?.discount_amount,
                    payable_amount: data?.booking_detail?.payable_amount,
                    event_id: data?.event_detail?.id,
                    coupon_code: data?.booking_detail?.coupon_code,
                    ticket_detail: data?.booking_detail?.ticket_detail,
                    booking_ticket: data?.booking_detail?.booking_ticket.map(
                      v => v.id,
                    ),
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
                  },
                  {
                    method: 'post',
                    endPoint: 'api/event-booking-payment',
                    attempt: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_ATTEMPT',
                    success: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_SUCCESS',
                    failure: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_FAILURE',
                    navigateTo: null,
                    saveBearerToken: false,
                    successInternalState: res => {
                      CustomAlert('Ticket purchased successfully', 'success');
                      setCheckoutLoading(false);
                      navigation.navigate(
                        'TicketDetails',
                        res.booking_payment_detail,
                      );
                    },
                    failureInternalState: () => {
                      setCheckoutLoading(false);
                    },
                    multipartFormData: false,
                  },
                ),
              );
              return;
            }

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
              payable_amount: parseFloat(
                data?.booking_detail?.payable_amount,
              ).toFixed(2),
              event_id: data?.event_detail?.id,
              coupon_code: data?.booking_detail?.coupon_code,
              ticket_detail: data?.booking_detail?.ticket_detail,
              booking_ticket: data?.booking_detail?.booking_ticket.map(
                v => v.id,
              ),
              total_ticket: data?.booking_detail?.total_ticket,
              price: parseFloat(data?.booking_detail?.payable_amount).toFixed(
                2,
              ),
              gst_amt: data?.booking_detail?.gst_amt,
              payed_amt: parseFloat(
                data?.booking_detail?.payable_amount,
              ).toFixed(2),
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
          isRectangle
          styleOverride={styles.styleBtn1}
          text="Checkout"
        />
      </View>
    </View>
  );
};

export default BuyTicket;

const styles = StyleSheet.create({
  styleBg: {flex: 1, backgroundColor: '#F7F9FC'},
  header: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
    paddingTop: hp(3),
    paddingBottom: hp(1.5),
    backgroundColor: 'white',
  },
  headerTxt: {
    fontFamily: allFont.bold,
    color: allColor.blue,
    fontSize: wp(4.8),
    marginTop: hp(2),
  },
  headerTxt1: {fontFamily: allFont.regular, color: '#B3B9C4'},
  marginH: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    backgroundColor: 'white',
  },
  styleTxt: {
    fontFamily: allFont.bold,
    fontSize: wp(4.5),
    color: 'black',
  },
  styleP: {
    marginTop: hp(2),
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    paddingBottom: hp(3),
  },
  txtP: {
    color: '#A6AEBB',
    fontFamily: allFont.regular,
    fontSize: wp(3.4),
  },
  styleP1: {
    ...globalStyle.spaceRowItem,
    width: wp(50),
  },
  txtP1: {
    fontFamily: allFont.semiBold,
    fontSize: wp(3.8),
  },
  txtP2: {
    fontFamily: allFont.bold,
    fontSize: wp(4.5),
    color: 'black',
  },
  container: {marginTop: hp(2), ...globalStyle.spaceRowItem},
  container1: {
    height: hp(4.5),
    width: wp(35),
    backgroundColor: '#E9F0FF',
    borderRadius: wp(2),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(3),
  },
  txtD: {
    fontFamily: allFont.medium,
    color: allColor.theme,
    fontSize: wp(3.2),
  },
  txtD1: {
    fontFamily: allFont.medium,
    color: '#1A873C',
    marginTop: hp(1),
    fontSize: wp(3.2),
  },
  txtD2: {
    fontFamily: allFont.semiBold,
    color: '#C71720',
  },
  styleInput: {
    width: wp(65),
    borderWidth: 1,
    height: hp(7),
    borderRadius: wp(3),
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
  },
  btnTxt: {fontSize: wp(3.4)},
  styleBtn: {
    width: wp(25),
    borderRadius: wp(2),
    height: hp(6),
    backgroundColor: allColor.blue,
  },
  styleBtn1: {borderRadius: wp(2)},
  styleBtnR: {
    width: wp(20),
    height: hp(5),
    ...globalStyle.itemInCenter,
  },
});
