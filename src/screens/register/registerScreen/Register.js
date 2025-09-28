import React, {useState} from 'react';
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
  Platform,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {CustomAlert} from '../../../functions/HelperFunction';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {signIn} from '../../login/google-login';
import {appleSignIn} from '../../login/apple-login';

const Register = ({navigation}) => {
  const actions = useDispatch();
  const [loading, setLoading] = useState(false);
  const store = useSelector(state => {
    return {login: state.login};
  });
  const [formData, setFormData] = useState({
    fcm_token: store.login.fcm?.token,
    email: '',
    role: 'user',
  });
  const [errorData, setErrorData] = useState({
    email: false,
  });
  const testEmail =
    /^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;

  const register = () => {
    if (formData.email === '') {
      setErrorData({
        email: true,
      });
      CustomAlert('Please enter your email');
    } else if (!testEmail.test(formData.email)) {
      setErrorData({...errorData, email: true});
      CustomAlert('Invalid Email');
    } else {
      setLoading(true);
      actions(
        allActions(formData, {
          method: 'post',
          endPoint: 'api/register',
          attempt: 'REGISTER_FETCHING_DATA_ATTEMPT',
          success: 'REGISTER_FETCHING_DATA_SUCCESS',
          failure: 'REGISTER_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: false,
          successInternalState: res => {
            setLoading(false);
            navigation.navigate('Verification', res);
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
      <View style={styles.container1}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image
            resizeMode="contain"
            source={allImage.back}
            style={globalStyle.styleImg5}
          />
        </TouchableOpacity>
        <Text style={styles.styleTxt}>What is your{'\n'}Email?</Text>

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
            styles.inputBox,
            errorData.email && {
              borderColor: allColor.errorData,
            },
          ]}
        />
      </View>
      <View style={styles.containerB}>
        <CustomButton
          isLoading={loading}
          isRectangle
          text="Continue"
          onPress={register}
        />
      </View>
      <Text style={styles.styleB}>Or continue with</Text>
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
    </View>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4), marginTop: hp(5)},
  styleTxt: {
    color: allColor.theme,
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(7),
    marginTop: hp(3),
  },
  inputBox: {
    ...globalStyle.txtInputStyle,
    color: 'black',
    fontFamily: allFont.fontSfUiRegular,
    marginTop: hp(3),
  },
  containerB: {...globalStyle.itemInBottom},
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

  styleB: {
    fontFamily: allFont.fontSfUiRegular,
    marginTop: hp(2.5),
    textAlign: 'center',
  },
});
