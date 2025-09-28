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
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {CustomAlert} from '../../../functions/HelperFunction';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';

const ForgotPassword = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {login: state.login};
  });
  const [formData, setFormData] = useState({
    email: '',
  });
  const [errorData, setErrorData] = useState({
    email: false,
  });
  const [loading, setLoading] = useState(false);

  const testEmail =
    /^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
  const register = () => {
    if (formData.email === '') {
      setErrorData({
        email: true,
      });
      CustomAlert('Fields are empty');
    } else if (!testEmail.test(formData.email)) {
      setErrorData({...errorData, email: true});
      CustomAlert('Invalid Email');
    } else {
      setLoading(true);

      actions(
        allActions(formData, {
          method: 'post',
          endPoint: 'api/send-otp',
          attempt: 'FORGOT_PASSOWRD_FETCHING_DATA_ATTEMPT',
          success: 'FORGOT_PASSOWRD_FETCHING_DATA_SUCCESS',
          failure: 'FORGOT_PASSOWRD_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: false,
          successInternalState: res => {
            navigation.navigate('OtpCode', res);
            setLoading(false);
          },
          failureInternalState: () => {
            setLoading(false);
          },
          multipartFormData: false,
        }),
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.container1}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image
            resizeMode="contain"
            source={allImage.back}
            style={styles.styleImg}
          />
        </TouchableOpacity>
        <Text style={styles.styleTxt}>Forgot{'\n'}Password?</Text>

        <Text style={styles.styleTxt1}>
          Enter the email address used to register this account. We will send
          you a link to change your password.
        </Text>

        <TextInput
          value={formData.email}
          onChangeText={email => {
            setFormData({...formData, email});
            setErrorData({...errorData, email: false});
          }}
          keyboardType="email-address"
          placeholderTextColor={allColor.textGrey}
          error={errorData.email}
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
          placeholder="Email Address"
          style={[
            styles.inputBox,
            errorData.email && {
              borderColor: allColor.errorData,
            },
          ]}
        />
      </View>
      {/* <TouchableOpacity on>
        <Text style={styles.styleTxt4}>Resend Link</Text>
      </TouchableOpacity> */}
      <View style={styles.containerB}>
        <CustomButton
          isLoading={loading}
          isRectangle
          text="SUBMIT"
          onPress={register}
        />
      </View>
    </View>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4), marginTop: hp(4)},
  styleImg: {height: wp(6), width: wp(6)},

  styleTxt: {
    color: allColor.theme,
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(7),
    marginTop: hp(3),
  },
  styleTxt1: {
    marginTop: hp(2),
    color: 'black',
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(3.7),
  },
  inputBox: {
    ...globalStyle.txtInputStyle,
    color: 'black',
    fontFamily: allFont.fontSfUiRegular,
    marginTop: hp(3),
  },
  styleTxt4: {
    color: allColor.theme,
    marginTop: hp(4),
    fontFamily: allFont.fontSfUiSemiBold,
    textAlign: 'right',
    marginRight: wp(4),
  },
  containerB: {...globalStyle.itemInBottom},
});
