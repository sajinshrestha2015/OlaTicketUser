import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  Keyboard,
  BackHandler,
  Linking,
  Platform,
} from 'react-native';
import {allColor, allFont, allImage, globalStyle} from '../../constants';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../component/button/CustomButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {CustomAlert} from '../../functions/HelperFunction';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../redux/AllAction';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {signIn} from './google-login';
import {appleSignIn} from './apple-login';

const Login = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {login: state.login, site: state.site};
  });
  const [formData, setFormData] = useState({
    fcm_token: store.login.fcm?.token,
    email: '',
    password: '',
    role: 'user',
  });
  const [errorData, setErrorData] = useState({
    fcm_token: false,
    email: false,
    password: false,
    role: false,
  });
  const [loading, setLoading] = useState(false);

  const [showPw, setShowPw] = useState(true);
  const [btnVisible, setBtnVisible] = useState(true);
  const testEmail =
    /^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;

  const login = () => {
    if (formData.email === '' || formData.password === '') {
      setErrorData({
        email: true,
        password: true,
      });
      CustomAlert('Fields are empty');
    } else if (!testEmail.test(formData.email)) {
      setErrorData({...errorData, email: true});
      CustomAlert('Invalid Email');
    } else if (formData.password.length <= 7) {
      setErrorData({...errorData, password: true});
      CustomAlert('Password must be 8 characters');
    } else {
      setLoading(true);

      actions(
        allActions(formData, {
          method: 'post',
          endPoint: 'api/login',
          attempt: 'LOGIN_FETCHING_DATA_ATTEMPT',
          success: 'LOGIN_FETCHING_DATA_SUCCESS',
          failure: 'LOGIN_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: true,
          successInternalState: res => {
            CustomAlert(res?.message, 'success');
            setLoading(false);
            setFormData({
              fcm_token: store.login.fcm?.token,
              email: '',
              password: '',
              role: 'user',
            });
            navigation.navigate('TabRoutes');
            navigation.navigate('Home');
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
    const bh = BackHandler.addEventListener('hardwareBackPress', () => {
      return true;
    });
    return () => {
      bh.remove();
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  const socialLogin = data => {
    setLoading(true);
    actions(
      allActions(
        {
          name: data.user.givenName + ' ' + data.user.familyName,
          email: data.user.email,
          access_token: data.user.id,
          fcm_token: store.login.fcm?.token,
        },
        {
          method: 'post',
          endPoint: '/api/social_login',
          attempt: 'SOCIAL_LOGIN_FETCHING_DATA_ATTEMPT',
          success: 'LOGIN_FETCHING_DATA_SUCCESS',
          failure: 'LOGIN_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: true,
          successInternalState: res => {
            CustomAlert(res?.message, 'success');
            setLoading(false);
            navigation.navigate('TabRoutes');
            navigation.navigate('Home');
          },
          failureInternalState: () => {
            setLoading(false);
          },
          multipartFormData: false,
        },
      ),
    );
  };
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container1}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{alignSelf: 'flex-start', paddingHorizontal: wp(4)}}>
            <Image
              source={allImage.back}
              style={{height: wp(6), width: wp(6)}}></Image>
          </TouchableOpacity>
          <Text style={styles.heading}>
            Welcome <Text style={styles.subHeading}>back !</Text>
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            value={formData.email}
            onChangeText={email => {
              setFormData({...formData, email});
              setErrorData({...errorData, email: false});
            }}
            onSubmitEditing={email => {
              setErrorData({
                ...errorData,
                email: !testEmail.test(formData.email),
              });
            }}
            onBlur={email => {
              setErrorData({
                ...errorData,
                email: !testEmail.test(formData.email),
              });
            }}
            keyboardType="email-address"
            placeholderTextColor={allColor.textGrey}
            placeholder="Email Address"
            style={[
              styles.styleTxtInput,
              errorData.email && {
                borderColor: allColor.errorData,
              },
            ]}
          />

          <View
            style={[
              styles.txtInputContainer,
              errorData.password && {
                borderColor: allColor.errorData,
              },
            ]}>
            <TextInput
              placeholderTextColor={allColor.textGrey}
              value={formData.password}
              onChangeText={password => {
                setFormData({...formData, password});
                setErrorData({...errorData, password: false});
              }}
              onSubmitEditing={password => {
                setErrorData({
                  ...errorData,
                  password: formData.password.length <= 7,
                });
              }}
              onBlur={password => {
                setErrorData({
                  ...errorData,
                  password: formData.password.length <= 7,
                });
              }}
              placeholder="Password"
              secureTextEntry={showPw}
              style={styles.styleTxtInput1}
            />
            <TouchableOpacity onPress={() => setShowPw(!showPw)}>
              <Image
                source={showPw ? allImage.eye : allImage.eyeclose}
                style={styles.inputImg}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.styleTxtB}>Forgot your password ?</Text>
          </TouchableOpacity>

          <Text style={styles.textStyle}>
            By registering or signing in, you agree our{'\n'}
          </Text>
          <TouchableWithoutFeedback
            style={{alignSelf: 'center'}}
            onPress={() =>
              Linking.openURL(store?.site?.response?.data?.terms_conditions_url)
            }>
            <Text
              style={[
                styles.textStyle,
                {
                  marginTop: 0,
                  fontStyle: 'italic',
                  color: allColor.theme,
                  fontWeight: 'bold',
                },
              ]}>
              Terms and Conditions
            </Text>
          </TouchableWithoutFeedback>
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={styles.containerB}>
          <CustomButton
            isLoading={store.login.isFetching}
            isRectangle
            text="Login"
            onPress={login}
          />
        </View>
      )}
      <>
        <Text style={styles.styleB}>Or Login with</Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            padding: wp(5),
          }}>
          <TouchableOpacity
            onPress={() => {
              signIn(
                data => {
                  socialLogin(data);
                  console.log(data, 'Apple data');
                },
                error => {
                  CustomAlert('Something went wrong');
                },
              );
            }}
            style={styles.styleS1}>
            <Image
              resizeMode="contain"
              style={{width: wp(5), height: wp(5)}}
              source={allImage.google}
            />
          </TouchableOpacity>

          {Platform.OS == 'ios' && (
            <TouchableOpacity
              onPress={() => {
                appleSignIn(
                  data => {
                    socialLogin(data);
                    console.log(data, 'Apple data');
                  },
                  error => {
                    CustomAlert('Something went wrong');
                  },
                );
              }}
              style={styles.styleS1}>
              <Image
                resizeMode="contain"
                style={{width: wp(5), height: wp(5)}}
                source={allImage.apple}
              />
            </TouchableOpacity>
          )}
        </View>
      </>
      <TouchableOpacity
        style={{paddingBottom: wp(8)}}
        onPress={() => navigation.navigate('Register')}>
        <Text style={styles.styleB}>
          Don’t have an account?
          <Text style={styles.styleB1}> Register here</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {paddingVertical: hp(5), alignItems: 'center'},
  heading: {fontFamily: allFont.fontSfUiBold, fontSize: wp(7)},
  subHeading: {fontSize: wp(10), color: allColor.theme},
  inputContainer: {marginHorizontal: wp(4)},
  styleTxtInput: {
    ...globalStyle.txtInputStyle,
    color: 'black',
    fontFamily: allFont.fontSfUiRegular,
  },
  styleS1: {
    width: wp(15),
    height: hp(5.5),
    borderWidth: 1,
    borderColor: '#DFE2E6',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(3),
    marginRight: wp(2),
  },
  txtInputContainer: {
    ...globalStyle.txtInputStyle,
    ...globalStyle.spaceRowItem,
    marginTop: hp(2),
  },
  styleTxtInput1: {
    height: hp(7),
    width: wp(70),
    fontFamily: allFont.fontSfUiRegular,
    color: 'black',
  },

  inputImg: {height: wp(5), width: wp(5)},
  textStyle: {
    textAlign: 'center',
    fontFamily: allFont.fontSfUiRegular,
    fontSize: wp(3.2),
    marginTop: hp(3),
    color: allColor.fontGrey,
  },
  containerB: {...globalStyle.itemInBottom},
  styleTxtB: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.4),
    textAlign: 'right',
    marginTop: hp(3),
    color: allColor.theme,
  },
  styleB: {
    fontFamily: allFont.fontSfUiRegular,
    marginTop: hp(2.5),
    textAlign: 'center',
  },
  styleB1: {color: allColor.theme},
});
