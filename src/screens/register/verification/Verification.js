import React, {useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../../component/button/CustomButton';
import {allColor, allFont, allImage, globalStyle} from '../../../constants';
import OtpCodeInput from '../../../component/input/OtpCodeInput';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';

const Verification = ({navigation, route}) => {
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
        <Text style={styles.styleTxt}>Verify Email</Text>
        <Text style={styles.styleTxt1}>
          Check your email. We've sent you the{'\n'}PIN {route.params.code} at
          <Text style={styles.styleTxt2}> {route.params.user?.email}</Text>
        </Text>
      </View>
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
      <TouchableOpacity
        onPress={() => {
          setLoading(true);
          actions(
            allActions(
              {email: route.params.user?.email},
              {
                method: 'post',
                endPoint: 'api/send-otp',
                attempt: 'REGISTER_FETCHING_DATA_ATTEMPT',
                success: 'REGISTER_FETCHING_DATA_SUCCESS',
                failure: 'REGISTER_FETCHING_DATA_FAILURE',
                navigateTo: null,
                saveBearerToken: false,
                successInternalState: () => {
                  setCode0('');
                  setCode1('');
                  setCode2('');
                  setCode3('');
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
      <View style={styles.container3}>
        <CustomButton
          isLoading={loading}
          onPress={() => {
            setLoading(true);
            actions(
              allActions(
                {
                  fcm_token: store.login.fcm?.token,
                  user_id: route.params?.user?.id,
                  otp: code0 + code1 + code2 + code3,
                },
                {
                  method: 'post',
                  endPoint: 'api/verify-otp',
                  attempt: 'VERIFY_OTP_FETCHING_DATA_ATTEMPT',
                  success: 'VERIFY_OTP_FETCHING_DATA_SUCCESS',
                  failure: 'VERIFY_OTP_FETCHING_DATA_FAILURE',
                  navigateTo: null,
                  saveBearerToken: false,
                  successInternalState: res => {
                    setLoading(false);
                    navigation.navigate('RegisterDetails', res);
                    console.log('hello');
                  },
                  failureInternalState: () => {
                    setLoading(false);
                  },
                  multipartFormData: false,
                },
              ),
            );
          }}
          isRectangle
          text="VERIFY"
        />
      </View>
    </View>
  );
};

export default Verification;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},

  container1: {marginHorizontal: wp(4), marginTop: hp(3)},
  container2: {...globalStyle.spaceRowItem, marginHorizontal: wp(4)},
  container3: {
    ...globalStyle.itemInBottom,
  },

  styleImg: {height: wp(5), width: wp(5)},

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
  styleTxt2: {color: allColor.theme},

  styleTxt4: {
    color: allColor.theme,
    marginTop: hp(4),
    fontFamily: allFont.fontSfUiSemiBold,
    textAlign: 'right',
    marginRight: wp(4),
  },
});
