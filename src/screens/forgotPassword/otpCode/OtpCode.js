import React, {useState, useRef} from 'react';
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
import OtpCodeInput from '../../../component/input/OtpCodeInput';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {isEmpty} from 'lodash';

const OtpCode = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {login: state.login};
  });

  const input1 = useRef();
  const input2 = useRef();
  const input3 = useRef();
  const input4 = useRef();
  const [code0, setCode0] = useState('');
  const [code1, setCode1] = useState('');
  const [code2, setCode2] = useState('');
  const [code3, setCode3] = useState('');
  const [loading, setLoading] = useState(false);

  const submitCode = () => {
    const code = code0 + code1 + code2 + code3;
    if (!isEmpty(code)) {
      setLoading(true);

      actions(
        allActions(
          {
            user_id: route?.params?.user?.id,
            otp: code,
            fcm_token: store?.login?.fcm?.token,
          },
          {
            method: 'post',
            endPoint: 'api/confirm-otp',
            attempt: 'VERIFY_FORGET_PASSWORD_CODE_FETCHING_DATA_ATTEMPT',
            success: 'VERIFY_FORGET_PASSWORD_CODE_FETCHING_DATA_SUCCESS',
            failure: 'VERIFY_FORGET_PASSWORD_CODE_FETCHING_DATA_FAILURE',
            navigateTo: null,
            saveBearerToken: false,
            successInternalState: res => {
              setLoading(false);
              navigation.navigate('ResetPassword', res);
            },
            failureInternalState: () => {
              setLoading(false);
              console.log('adf');
            },
            multipartFormData: false,
          },
        ),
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
        <Text style={styles.styleTxt}>
          Enter <Text style={{color: allColor.theme}}>Code</Text>
        </Text>
        <Text style={styles.styleTxt1}>
          Check your email. We've sent you the PIN at{' '}
          {route?.params?.user?.email}
        </Text>
        <View style={styles.container2}>
          <OtpCodeInput
            value={code0}
            inputRef={input1}
            onSubmitEditing={() => input2.current.focus()}
            onChangeText={val => {
              setCode0(val);
              if (val != '') {
                input2.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input1.current.focus();
              }
            }}
            inputRef={input2}
            onSubmitEditing={() => input3.current.focus()}
            onChangeText={val => {
              setCode1(val);
              if (val != '') {
                input3.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input2.current.focus();
              }
            }}
            inputRef={input3}
            onSubmitEditing={() => input4.current.focus()}
            onChangeText={val => {
              setCode2(val);
              if (val != '') {
                input4.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input3.current.focus();
              }
            }}
            inputRef={input4}
            onSubmitEditing={() => ''}
            onChangeText={val => setCode3(val)}
          />
        </View>
      </View>
      <TouchableOpacity
        onPress={() => {
          setLoading(true);
          actions(
            allActions(
              {email: route?.params?.user?.email},
              {
                method: 'post',
                endPoint: 'api/send-otp',
                attempt: 'FORGOT_PASSOWRD_FETCHING_DATA_ATTEMPT',
                success: 'FORGOT_PASSOWRD_FETCHING_DATA_SUCCESS',
                failure: 'FORGOT_PASSOWRD_FETCHING_DATA_FAILURE',
                navigateTo: null,
                saveBearerToken: false,
                successInternalState: res => {
                  setLoading(false);
                },
                failureInternalState: () => {
                  setLoading(false);
                },
                multipartFormData: false,
              },
            ),
          );
        }}>
        <Text style={styles.styleTxt4}>Resend Code</Text>
      </TouchableOpacity>
      <View style={styles.containerB}>
        <CustomButton
          isLoading={loading}
          isRectangle
          text="VERIFY"
          onPress={submitCode}
        />
      </View>
    </View>
  );
};

export default OtpCode;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4), marginTop: hp(4)},
  styleImg: {height: wp(6), width: wp(6)},

  styleTxt: {
    color: 'black',
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(7),
    marginTop: hp(3),
  },
  styleTxt1: {
    marginTop: hp(2),
    color: 'black',
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(3.2),
  },
  styleTxtInput: {
    ...globalStyle.txtInputStyle,
    color: 'black',
    fontFamily: allFont.fontSfUiRegular,
    marginTop: hp(5),
  },
  containerB: {...globalStyle.itemInBottom},
  styleTxt4: {
    color: allColor.theme,
    marginTop: hp(4),
    fontFamily: allFont.fontSfUiSemiBold,
    textAlign: 'right',
    marginRight: wp(4),
  },
  container2: {...globalStyle.spaceRowItem, marginHorizontal: wp(4)},
});
