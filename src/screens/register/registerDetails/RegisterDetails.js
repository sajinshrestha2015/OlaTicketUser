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
  TouchableOpacity,
  ScrollView,
  Keyboard,
  Linking,
  TouchableNativeFeedback,
} from 'react-native';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {CustomAlert} from '../../../functions/HelperFunction';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useDispatch, useSelector} from 'react-redux';
import {isEmpty} from 'lodash';
import {allActions} from '../../../redux/AllAction';

const genderOptions = ['Male', 'Female', 'Others'];
const RegisterDetails = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {login: state.login, site: state.site};
  });

  const [selectGender, setSelectGender] = useState('Male');
  const [btnVisible, setBtnVisible] = useState(true);

  useEffect(() => {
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

  const [formData, setFormData] = useState({
    full_name: '',
    password: '',
    address: '',
    phone: '',
    referral_code: '',
    fcm_token: store.login.fcm?.token,
    user_id: route.params.user.id,
    password_confirmation: '',
    detail: '',
    image: '',
    gender: '',
  });
  const [errorData, setErrorData] = useState({
    full_name: false,
    password: false,
    address: false,
    phone: false,
    referral_code: false,
  });
  const [loading, setLoading] = useState(false);

  const submitRegisterDetails = () => {
    if (
      formData.full_name === '' ||
      formData.password.length < 8 ||
      formData.phone === ''
      // || formData.address === ''
    ) {
      setErrorData({
        full_name: isEmpty(formData.full_name),
        password: formData.password.length < 8,
        phone: isEmpty(formData.phone),
        // address: isEmpty(formData.address),
        referral_code: false,
      });
      CustomAlert('Fields are empty');
    } else {
      setLoading(true);
      actions(
        allActions(formData, {
          method: 'post',
          endPoint: 'api/save-register',
          attempt: 'REGISTER_DETAILS_FETCHING_DATA_ATTEMPT',
          success: 'REGISTER_DETAILS_FETCHING_DATA_SUCCESS',
          failure: 'REGISTER_DETAILS_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: route.params.access_token,
          successInternalState: () => {
            setLoading(false);
            navigation.navigate('Login');
          },
          failureInternalState: () => {
            setLoading(false);
            console.log('adf');
          },
          multipartFormData: false,
        }),
      );
    }
  };
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{flex: 1, height: hp(100), justifyContent: 'space-between'}}>
          <View style={styles.container1}>
            <TouchableOpacity onPress={() => navigation.goBack(null)}>
              <Image
                resizeMode="contain"
                source={allImage.back}
                style={styles.styleImg}
              />
            </TouchableOpacity>
            <Text style={styles.styleTxt}>Register</Text>

            <TextInput
              value={formData.full_name}
              onChangeText={full_name => {
                setFormData({...formData, full_name});
                setErrorData({...errorData, full_name: false});
              }}
              onSubmitEditing={full_name => {
                setErrorData({
                  ...errorData,
                  full_name: isEmpty(formData.full_name),
                });
              }}
              onBlur={full_name => {
                setErrorData({
                  ...errorData,
                  full_name: isEmpty(formData.full_name),
                });
              }}
              placeholderTextColor={allColor.fontGrey}
              placeholder="Full Name"
              style={[
                styles.styleTxtInput,
                errorData.full_name && {
                  borderColor: allColor.errorData,
                },
              ]}
            />

            <TextInput
              value={formData.password}
              secureTextEntry={true}
              onChangeText={password => {
                setFormData({
                  ...formData,
                  password,
                  password_confirmation: password,
                });
                setErrorData({...errorData, password: false});
              }}
              placeholderTextColor={allColor.fontGrey}
              onSubmitEditing={password => {
                setErrorData({
                  ...errorData,
                  password: formData.password.length < 8,
                });
              }}
              onBlur={password => {
                setErrorData({
                  ...errorData,
                  password: formData.password.length < 8,
                });
              }}
              placeholder="Password"
              style={[
                styles.styleTxtInput,
                errorData.password && {
                  borderColor: allColor.errorData,
                },
              ]}
            />

            <View>
              <Menu>
                <MenuTrigger>
                  <View style={styles.styleMenu}>
                    <Text
                      style={{
                        color:
                          selectGender === 'Gender'
                            ? allColor.fontGrey
                            : 'black',
                        fontSize: wp(3.2),
                        fontFamily: allFont.fontSfUiRegular,
                      }}>
                      {selectGender}
                    </Text>
                    <Image
                      source={allImage.downArrow}
                      resizeMode="contain"
                      style={styles.styleMenuImg}
                    />
                  </View>
                </MenuTrigger>

                <MenuOptions optionsContainerStyle={styles.styleMenu1}>
                  <ScrollView showsVerticalScrollIndicator={false}>
                    {genderOptions.map((item, index) => (
                      <MenuOption
                        onSelect={() => {
                          setSelectGender(item);
                          setFormData({...formData, gender: item});
                        }}
                        key={index}>
                        <View style={styles.styleMenu2}>
                          <Text style={styles.styleMenuTxt}>{item}</Text>
                        </View>
                      </MenuOption>
                    ))}
                  </ScrollView>
                </MenuOptions>
              </Menu>
            </View>

            <TextInput
              value={formData.address}
              onChangeText={address => {
                setFormData({...formData, address});
                setErrorData({...errorData, address: false});
              }}
              placeholderTextColor={allColor.fontGrey}
              placeholder="Address"
              style={[
                styles.styleTxtInput,
                errorData.address && {
                  borderColor: allColor.errorData,
                },
              ]}
            />
            <TextInput
              value={formData.phone}
              onChangeText={phone => {
                setFormData({...formData, phone});
                setErrorData({...errorData, phone: false});
              }}
              onSubmitEditing={phone => {
                setErrorData({...errorData, phone: isEmpty(formData.phone)});
              }}
              onBlur={phone => {
                setErrorData({...errorData, phone: isEmpty(formData.phone)});
              }}
              keyboardType="phone-pad"
              placeholderTextColor={allColor.fontGrey}
              placeholder="Mobile Number"
              style={[
                styles.styleTxtInput,
                errorData.phone && {
                  borderColor: allColor.errorData,
                },
              ]}
            />

            {/* <TextInput
            placeholderTextColor={allColor.fontGrey}
            placeholder="Referral Code"
            value={formData.referral_code}
            onChangeText={referral_code => {
              setFormData({...formData, referral_code});
              setErrorData({...errorData, referral_code: false});
            }}
            error={errorData.referral_code}
            onSubmitEditing={referral_code => {
              setErrorData({
                ...errorData,
                referral_code: isEmpty(formData.referral_code),
              });
            }}
            onBlur={referral_code => {
              setErrorData({
                ...errorData,
                referral_code: isEmpty(formData.referral_code),
              });
            }}
            style={styles.styleTxtInput}
          /> */}
          </View>
          {btnVisible && (
            <View style={styles.containerB}>
              <CustomButton
                isLoading={loading}
                isRectangle
                text="Register"
                onPress={submitRegisterDetails}
              />
              <Text style={styles.styleTxtB}>
                By clicking Sign Up, you agree to our{'\n'}
                <TouchableNativeFeedback
                  style={{
                    alignSelf: 'center',
                  }}
                  onPress={() =>
                    Linking.openURL(
                      store?.site?.response?.data?.terms_conditions_url,
                    )
                  }>
                  <Text
                    style={[
                      styles.styleTxtB,
                      {
                        fontWeight: 'bold',
                        marginTop: 0,
                        paddingTop: 0,
                        fontStyle: 'italic',
                        marginHorizontal: 0,
                        color: allColor.theme,
                      },
                    ]}>
                    Terms of use
                  </Text>
                </TouchableNativeFeedback>{' '}
                and{' '}
                <TouchableNativeFeedback
                  style={{
                    alignSelf: 'center',
                  }}
                  onPress={() =>
                    Linking.openURL(
                      store?.site?.response?.data?.privacy_policy_url,
                    )
                  }>
                  <Text
                    style={[
                      styles.styleTxtB,
                      {
                        fontWeight: 'bold',
                        marginTop: 0,
                        paddingTop: 0,
                        fontStyle: 'italic',
                        marginHorizontal: 0,
                        color: allColor.theme,
                      },
                    ]}>
                    Privacy Policy
                  </Text>
                </TouchableNativeFeedback>
                . You may receive SMS Notifications from us and can opt out any
                time.
              </Text>
            </View>
          )}
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default RegisterDetails;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},

  container1: {marginHorizontal: wp(4), marginTop: hp(4)},

  styleImg: {height: wp(5), width: wp(5)},
  styleTxt: {
    color: allColor.theme,
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(8),
    marginTop: hp(3),
    marginBottom: hp(4),
  },
  styleTxtInput: {
    fontFamily: allFont.fontSfUiRegular,
    height: hp(7),
    width: wp(92),
    borderBottomWidth: 1,
    borderRadius: wp(2),
    borderColor: allColor.fontGrey,
    paddingHorizontal: wp(4),
    color: 'black',
    marginTop: hp(2),
  },
  containerB: {...globalStyle.itemInBottom},
  styleTxtB: {
    color: allColor.fontGrey,
    fontFamily: allFont.fontSfUiRegular,
    fontSize: wp(3),
    marginTop: hp(3),
    marginHorizontal: wp(4),
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },

  styleMenu: {
    borderBottomWidth: 1,
    height: hp(7),
    borderColor: allColor.fontGrey,
    paddingHorizontal: wp(3),
    width: wp(92),
    ...globalStyle.spaceRowItem,
    borderRadius: wp(1),
    marginTop: hp(2),
  },
  styleMenu1: {
    marginTop: hp(8),
    width: wp(25),
    height: hp(14),
    marginLeft: wp(65),
    backgroundColor: allColor.backgroundColor,
  },
  styleMenu2: {
    height: hp(3.5),
    borderBottomWidth: 1,
    alignItems: 'center',
    borderColor: allColor.borderColor,
  },
  styleMenuTxt: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.2),
  },
  styleMenuImg: {height: wp(3.5), width: wp(3.5)},
});
