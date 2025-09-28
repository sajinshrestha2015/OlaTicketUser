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
  Modal,
  SafeAreaView,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import WebView from 'react-native-webview';
import {baseURL} from '../../../redux/AllApi';
import {allActions} from '../../../redux/AllAction';
import {CustomAlert} from '../../../functions/HelperFunction';
import {useDispatch, useSelector} from 'react-redux';
const AddPayment = ({navigation, route}) => {
  const actions = useDispatch();

  const store = useSelector(state => {
    return {site: state?.site};
  });
  const [loading, setLoading] = useState(false);

  const [selectedPayment, setSelectedPayment] = useState('stripe');
  const getQueryParams = url => {
    const paramArr = url.slice(url.indexOf('?') + 1).split('&');
    const params = {};
    paramArr.map(param => {
      const [key, val] = param.split('=');
      params[key] = decodeURIComponent(val);
    });
    return params;
  };
  console.log('route.params', route.params);
  const [approvedUrl, setApprovedUrl] = useState(false);
  const paypalToken = store?.site?.response?.data?.paypal_access_token;
  console.log('paypalToken', paypalToken);
  return (
    <View style={styles.container}>
      <HeaderTop
        text="Add Payment"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />

      <View style={styles.container1}>
        <Text style={styles.styleTxt}>Payment Methods</Text>
        <TouchableOpacity
          onPress={() => {
            setSelectedPayment('stripe');
          }}
          style={styles.container2}>
          <View style={{...globalStyle.itemInRow}}>
            <Image
              resizeMode="contain"
              source={allImage.epay}
              style={styles.styleImg}
            />
            <Text style={styles.styleTxt1}>Credit Card</Text>
          </View>
          {selectedPayment == 'stripe' && (
            <Image
              resizeMode="contain"
              source={allImage.tick}
              style={{...globalStyle.styleImg5, tintColor: 'red'}}
            />
          )}
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => {
            setSelectedPayment('paypal');
          }}
          style={styles.container2}>
          <View style={{...globalStyle.itemInRow}}>
            <Image
              resizeMode="contain"
              source={allImage.paypal}
              style={styles.styleImg}
            />
            <Text style={styles.styleTxt1}>PayPal</Text>
          </View>
          {selectedPayment == 'paypal' && (
            <Image
              resizeMode="contain"
              source={allImage.tick}
              style={{...globalStyle.styleImg5, tintColor: 'red'}}
            />
          )}
        </TouchableOpacity> */}
        {/* <Text style={styles.styleTxt}> Add Payment Methods</Text>
        <View style={styles.container2}>
          <View style={styles.container3}>
            <View style={{width: wp(10)}}>
              <Image
                resizeMode="contain"
                source={allImage.google}
                style={styles.styleImg1}
              />
            </View>

            <Text style={styles.styleTxt1}>Google Pay</Text>
          </View>
          <View />
        </View>
        <View style={styles.container2}>
          <View style={styles.container3}>
            <Image
              resizeMode="contain"
              source={allImage.stripe}
              style={styles.styleImg}
            />
            <Text style={styles.styleTxt1}>Apple Pay</Text>
          </View>
          <View />
        </View> */}
      </View>
      <Modal visible={approvedUrl !== false}>
        <SafeAreaView></SafeAreaView>
        <WebView
          onNavigationStateChange={logs => {
            console.log(logs.url, '-------- logs');
            if (logs.url.includes('paymentId=PAYID')) {
              const params = getQueryParams(logs.url);
              console.log(params, '---- logs params');
              // Linking.openURL(res.receipt_url);
              const dataToSend = {
                ...route.params,
                paymentMethod: 'card',
                card: {},
                transactionId: params?.paymentId,
                receiptUrl: '',
                discount_amount:
                  route.params.price - route.params.payable_amount,
              };
              actions(
                allActions(dataToSend, {
                  method: 'post',
                  endPoint: 'api/event-booking-payment',
                  attempt: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_ATTEMPT',
                  success: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_SUCCESS',
                  failure: 'EVENT_BOOKING_PAYMENT_FETCHING_DATA_FAILURE',
                  navigateTo: null,
                  saveBearerToken: false,
                  successInternalState: res => {
                    CustomAlert('Ticket purchased successfully', 'success');
                    // setLoading(false);
                    navigation.navigate(
                      'TicketDetails',
                      res.booking_payment_detail,
                    );
                  },
                  failureInternalState: () => {
                    // setLoading(false);
                  },
                  multipartFormData: false,
                }),
              );

              setApprovedUrl(false);
            }
            if (logs.url.includes(baseURL)) {
              setApprovedUrl(false);
            }
          }}
          source={{uri: approvedUrl}}
          style={{flex: 1}}
        />
      </Modal>
      <View style={styles.containerB}>
        <CustomButton
          isLoading={loading}
          onPress={() => {
            if (selectedPayment == 'stripe') {
              navigation.navigate('PaymentDetails', {
                ...route.params,
                paymentMethod: 'card',
              });
            } else {
              setLoading(true);

              fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/x-www-form-urlencoded',
                  Authorization: 'Bearer ' + paypalToken,
                },
                body: 'grant_type=client_credentials',
              })
                .then(v => v.json())
                .then(data => {
                  console.log(data, 'oauth2/token');
                  fetch(
                    'https://api-m.sandbox.paypal.com/v1/payments/payment',
                    {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + data.access_token,
                      },
                      body: JSON.stringify({
                        intent: 'sale',
                        payer: {
                          payment_method: 'PAYPAL',
                        },
                        transactions: [
                          {
                            amount: {
                              total: route.params?.price,
                              currency: 'AUD',
                              details: {
                                subtotal:
                                  route.params?.price -
                                  route.params?.price.gst_amt,
                                tax: route.params?.price.gst_amt,
                                shipping: '0',
                                handling_fee: '0',
                                shipping_discount: '0',
                                insurance: '0',
                              },
                            },
                          },
                        ],
                        redirect_urls: {
                          return_url: baseURL,
                          cancel_url: baseURL,
                        },
                      }),
                    },
                  )
                    .then(v => v.json())
                    .then(data => {
                      setLoading(false);
                      const {links} = data;
                      const approvedUrl = links.find(
                        data => data.rel == 'approval_url',
                      );
                      console.log(approvedUrl);
                      setApprovedUrl(approvedUrl?.href);
                    })
                    .catch(v => {
                      setLoading(false);
                    });
                })
                .catch(() => {
                  setLoading(false);
                });
            }
          }}
          isRectangle
          text="Continue"
        />
      </View>
    </View>
  );
};

export default AddPayment;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4)},
  styleTxt: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(4),
    marginTop: hp(3),
  },
  container2: {...globalStyle.spaceRowItem, paddingVertical: hp(1)},
  styleImg: {height: wp(10), width: wp(10)},
  styleImg1: {...globalStyle.styleImg5},

  styleTxt1: {
    fontFamily: allFont.fontSfUiRegular,
    marginLeft: wp(4),
    fontSize: wp(3.4),
  },
  container3: {...globalStyle.itemInRow},
  containerB: {...globalStyle.itemInBottom},
});
