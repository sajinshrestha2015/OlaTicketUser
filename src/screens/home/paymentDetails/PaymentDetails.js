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
  TextInput,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import {useDispatch, useSelector} from 'react-redux';
import {isEmpty} from 'lodash';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {allActions} from '../../../redux/AllAction';
import StripeApi from '../../../redux/StripeApi';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {CustomAlert} from '../../../functions/HelperFunction';

const PaymentDetails = ({navigation, route}) => {
  console.log('route.params', route.params);
  const actions = useDispatch();
  const store = useSelector(state => {
    return {event: state.event, profile: state.profile, site: state.site};
  });
  const [formData, setFormData] = useState({
    ...route.params,
    transactionId: '',
    receiptUrl: '',
    card: {
      name: '',
      number: '',
      expiry: '',
      month: '',
      year: '',
      cvc: '',
    },
  });
  const [errorData, setErrorData] = useState({
    ...route.params,
    transactionId: '',
    receiptUrl: '',
    card: {
      name: false,
      number: false,
      expiry: false,
      month: false,
      year: false,
      cvc: false,
    },
  });
  const [loading, setLoading] = useState(false);
  return (
    <View style={styles.container}>
      <HeaderTop
        text="Payment Details"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />

      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.container1}>
        <View style={styles.container2}>
          <Text style={styles.styleTxt}>No. of Selected Tickets</Text>
          <Text style={styles.styleTxt}>{formData.total_ticket}</Text>
        </View>
        {!isEmpty(formData.coupon_code) && (
          <View style={styles.container2}>
            <Text style={styles.styleTxt}>Coupon Code</Text>
            <Text style={styles.styleTxt}>{formData.coupon_code}</Text>
          </View>
        )}
        <View style={styles.container2}>
          <Text style={styles.styleTxt}>Total</Text>
          <Text style={styles.styleTxt}>${formData.price}</Text>
        </View>
        <Text style={styles.styleTxt1}>All fields are required</Text>
        <Text style={styles.styleTxt2}>Card Name</Text>

        <View
          style={[
            styles.container3,
            errorData?.card?.name && {borderColor: allColor.errorData},
          ]}>
          <TextInput
            placeholderTextColor={allColor.textGrey}
            placeholder="Card Name"
            value={formData.card.name}
            onChangeText={name => {
              setFormData({...formData, card: {...formData.card, name}});
              setErrorData({
                ...errorData,
                card: {...errorData.card, name: false},
              });
            }}
            error={errorData.card.name}
            onSubmitEditing={name => {
              setErrorData({
                ...errorData,
                card: {...errorData.card, name: isEmpty(formData.card.name)},
              });
            }}
            onBlur={name => {
              setErrorData({
                ...errorData,
                card: {...errorData.card, name: isEmpty(formData.card.name)},
              });
            }}
            style={[styles.styleTxtInput1]}
          />
        </View>
        <Text style={styles.styleTxt2}>Card Number</Text>

        <View
          style={[
            styles.container3,
            errorData?.card?.number && {borderColor: allColor.errorData},
          ]}>
          <TextInput
            placeholderTextColor={allColor.textGrey}
            keyboardType="number-pad"
            placeholder="Card Number"
            value={formData.card.number}
            maxLength={19}
            onChangeText={number => {
              const num =
                number.length % 5 !== 4
                  ? number
                      .replace(/[^\dA-Z]/g, '')
                      .replace(/(.{4})/g, '$1-')
                      .trim()
                  : number;
              setFormData({...formData, card: {...formData.card, number: num}});
              setErrorData({
                ...errorData,
                card: {...errorData.card, number: false},
              });
            }}
            error={errorData.card.number}
            onSubmitEditing={number => {
              setErrorData({
                ...errorData,
                card: {
                  ...errorData.card,
                  number: isEmpty(formData.card.number),
                },
              });
            }}
            onBlur={number => {
              setErrorData({
                ...errorData,
                card: {
                  ...errorData.card,
                  number: isEmpty(formData.card.number),
                },
              });
            }}
            style={[styles.styleTxtInput1]}
          />
          <View style={styles.container4}>
            <Image
              resizeMode="contain"
              source={allImage.visa}
              style={styles.styleImg}
            />
            <Image
              resizeMode="contain"
              source={allImage.masterIcon}
              style={styles.styleImg}
            />
          </View>
        </View>
        <View style={styles.container5}>
          <View>
            <Text style={styles.styleTxt2}>Expiry Date</Text>
            <TextInput
              placeholderTextColor={allColor.textGrey}
              placeholder="MM/YY"
              value={formData.card.expiry}
              maxLength={5}
              keyboardType="number-pad"
              onChangeText={expiry => {
                const date =
                  expiry.length % 3 !== 2
                    ? expiry
                        .replace(/[^\dA-Z]/g, '')
                        .replace(/(.{2})/g, '$1-')
                        .trim()
                    : expiry;
                setFormData({
                  ...formData,
                  card: {...formData.card, expiry: date},
                });
                setErrorData({
                  ...errorData,
                  card: {...errorData.card, expiry: false},
                });
              }}
              error={errorData.card.expiry}
              onSubmitEditing={expiry => {
                setErrorData({
                  ...errorData,
                  card: {
                    ...errorData.card,
                    expiry: isEmpty(formData.card.expiry),
                  },
                });
              }}
              onBlur={expiry => {
                setErrorData({
                  ...errorData,
                  card: {
                    ...errorData.card,
                    expiry: isEmpty(formData.card.expiry),
                  },
                });
              }}
              style={[
                styles.styleTxtInput2,
                errorData?.card?.cvc && {borderColor: allColor.errorData},
              ]}
            />
          </View>
          <View>
            <Text style={styles.styleTxt2}>CVC</Text>
            <TextInput
              keyboardType="number-pad"
              placeholderTextColor={allColor.textGrey}
              placeholder="123"
              value={formData.card.cvc}
              onChangeText={cvc => {
                setFormData({...formData, card: {...formData.card, cvc}});
                setErrorData({
                  ...errorData,
                  card: {...errorData.card, cvc: false},
                });
              }}
              error={errorData.card.cvc}
              onSubmitEditing={cvc => {
                setErrorData({
                  ...errorData,
                  card: {...errorData.card, cvc: isEmpty(formData.card.cvc)},
                });
              }}
              onBlur={cvc => {
                setErrorData({
                  ...errorData,
                  card: {...errorData.card, cvc: isEmpty(formData.card.cvc)},
                });
              }}
              style={[
                styles.styleTxtInput2,
                errorData?.card?.cvc && {borderColor: allColor.errorData},
              ]}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <Text style={styles.styleTxtB}>
        By continuing, you will agree to our payment
        <TouchableWithoutFeedback
          style={{
            width: wp(100),
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
          }}
          onPress={() =>
            Linking.openURL(store?.site?.response?.data?.terms_conditions_url)
          }>
          <Text style={styles.styleTxtB1}> terms and conditions.</Text>
        </TouchableWithoutFeedback>
      </Text>
      <View
        style={[
          styles.containerB,
          {
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}>
        <CustomButton
          isLoading={loading}
          onPress={() => {
            const errorData = {
              name: isEmpty(formData.card.name),
              cvc: isEmpty(formData.card.cvc),
              number: isEmpty(formData.card.number),
              expiry: isEmpty(formData.card.expiry),
            };
            if (Object.values(errorData).includes(true)) {
              setErrorData({
                ...errorData,
                card: errorData,
              });
              CustomAlert('Some fields are not valid');
            } else {
              /** Card Implementation TODO */
              const expiry = formData.card.expiry.split('-');
              setLoading(true);
              actions(
                allActions(null, {
                  method: false,
                  endPoint: () => {
                    return StripeApi.tokens(
                      {
                        ...formData.card,
                        expiry: isEmpty(formData.card.expiry),
                        year: expiry[1],
                        month: expiry[0],
                      },
                      store.site.response.data.stripe_key,
                    );
                  },
                  attempt: 'STRIPE_TOKEN_FETCHING_DATA_ATTEMPT',
                  success: 'STRIPE_TOKEN_FETCHING_DATA_SUCCESS',
                  failure: 'STRIPE_TOKEN_FETCHING_DATA_FAILURE',
                  navigateTo: null,
                  saveBearerToken: false,
                  successInternalState: res => {
                    actions(
                      allActions(null, {
                        method: false,
                        endPoint: () => {
                          return StripeApi.charges(
                            {
                              id: res.id,
                              amount: formData.payed_amt,
                              user: {
                                first_name: store.profile.response.name,
                                last_name: '',
                                email: store.profile.response.email,
                                id: formData.event_id,
                              },
                              customerId: null,
                            },
                            store.site.response.data.stripe_key,
                          );
                        },
                        attempt: 'STRIPE_TOKEN_FETCHING_DATA_ATTEMPT',
                        success: 'STRIPE_TOKEN_FETCHING_DATA_SUCCESS',
                        failure: 'STRIPE_TOKEN_FETCHING_DATA_FAILURE',
                        navigateTo: null,
                        saveBearerToken: false,
                        successInternalState: res => {
                          console.log('Success', res);
                          // Linking.openURL(res.receipt_url);
                          const dataToSend = {
                            ...formData,
                            card: {},
                            transactionId: res.id,
                            receiptUrl: res.receipt_url,
                            discount_amount:
                              formData.price - formData.payable_amount,
                          };
                          actions(
                            allActions(dataToSend, {
                              method: 'post',
                              endPoint: 'api/event-booking-payment',
                              attempt:
                                'EVENT_BOOKING_PAYMENT_FETCHING_DATA_ATTEMPT',
                              success:
                                'EVENT_BOOKING_PAYMENT_FETCHING_DATA_SUCCESS',
                              failure:
                                'EVENT_BOOKING_PAYMENT_FETCHING_DATA_FAILURE',
                              navigateTo: null,
                              saveBearerToken: false,
                              successInternalState: res => {
                                CustomAlert(
                                  'Ticket purchased successfully',
                                  'success',
                                );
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
                            }),
                          );
                        },
                        failureInternalState: res => {
                          setLoading(false);
                          console.log('Failed', res);
                        },
                        multipartFormData: false,
                      }),
                    );
                  },
                  failureInternalState: res => {
                    setLoading(false);
                    console.log('Failed', res);
                  },
                  multipartFormData: false,
                }),
              );
            }
          }}
          isRectangle
          text="Continue"
        />
      </View>
    </View>
  );
};

export default PaymentDetails;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4), marginTop: hp(1)},
  container2: {
    ...globalStyle.spaceRowItem,
    marginTop: hp(2),
  },
  styleTxt: {fontFamily: allFont.fontSfUiSemiBold, fontSize: wp(3.8)},
  styleTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(4),
    marginTop: hp(3),
  },
  styleTxt2: {
    fontFamily: allFont.fontSfUiSemiBold,
    marginTop: hp(3),
    fontSize: wp(3.7),
  },
  container3: {
    ...globalStyle.txtInputStyle,
    ...globalStyle.spaceRowItem,
    marginTop: hp(1.5),
    backgroundColor: allColor.bgGrey,
  },
  styleTxtInput1: {
    fontFamily: allFont.fontSfUiMedium,
    height: hp(7),
    width: wp(60),
  },
  container4: {
    ...globalStyle.spaceRowItem,
    width: wp(18),
  },
  styleImg: {height: wp(7), width: wp(7)},
  container5: {...globalStyle.spaceRowItem},
  styleTxtInput2: {
    ...globalStyle.txtInputStyle,
    width: wp(44),
    marginTop: hp(1),
    backgroundColor: allColor.bgGrey,
  },
  styleTxtB: {
    marginTop: hp(2),
    fontSize: wp(3.2),
    fontFamily: allFont.fontSfUiMedium,
    textAlign: 'center',
  },
  styleTxtB1: {color: allColor.theme, textAlign: 'center', alignSelf: 'center'},
  containerB: {...globalStyle.itemInBottom},
});
