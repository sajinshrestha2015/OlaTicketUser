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
  Keyboard,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {CustomAlert} from '../../../functions/HelperFunction';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {isEmpty} from 'lodash';

const ResetPassword = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {login: state.login};
  });
  const [formData, setFormData] = useState({
    email: route.params?.user?.email,
    password: '',
    password_confirmation: '',
  });
  const [errorData, setErrorData] = useState({
    email: false,
    password: false,
    password_confirmation: false,
  });

  const [loading, setLoading] = useState(false);

  const [showPw, setShowPw] = useState(true);
  const [showPw1, setShowPw1] = useState(true);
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

  const resetPw = () => {
    if (formData.password === '' || formData.password_confirmation === '') {
      setErrorData({password: true, password_confirmation: true});
      CustomAlert('Fields cannot be empty');
    } else if (
      formData.password.length <= 7 ||
      formData.password_confirmation.length <= 7
    ) {
      setErrorData({password: true, password_confirmation: true});
      CustomAlert('Password must be 8 characters');
    } else if (formData.password !== formData.password_confirmation) {
      setErrorData({password: true, password_confirmation: true});
      CustomAlert('Password didnot matched');
    } else {
      setLoading(true);
      actions(
        allActions(formData, {
          method: 'post',
          endPoint: 'api/password-update',
          attempt: 'RESET_PASSWORD_FETCHING_DATA_ATTEMPT',
          success: 'RESET_PASSWORD_FETCHING_DATA_SUCCESS',
          failure: 'RESET_PASSWORD_FETCHING_DATA_FAILURE',
          navigateTo: null,
          saveBearerToken: false,
          successInternalState: () => {
            setLoading(false);
            navigation.navigate('Login');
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
      <KeyboardAwareScrollView>
        <View style={styles.container1}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Image
              resizeMode="contain"
              source={allImage.back}
              style={styles.styleImg}
            />
          </TouchableOpacity>
          <Text style={styles.styleTxt}>
            Enter{'\n'}
            <Text style={{color: allColor.theme}}>New Password?</Text>{' '}
          </Text>

          <View
            style={[
              styles.TextInputContainer,
              errorData.password && {
                borderColor: allColor.errorData,
              },
            ]}>
            <TextInput
              placeholderTextColor={allColor.darkGrey}
              placeholder="NEW PASSWORD"
              secureTextEntry={showPw}
              value={formData.password}
              onChangeText={password => {
                setFormData({...formData, password});
                setErrorData({...errorData, password: false});
              }}
              error={errorData.password}
              onSubmitEditing={password => {
                setErrorData({
                  ...errorData,
                  password: isEmpty(formData.password),
                });
              }}
              onBlur={password => {
                setErrorData({
                  ...errorData,
                  password: isEmpty(formData.password),
                });
              }}
              style={styles.styleTxtInput1}
            />
            <CustomButton onPress={() => setShowPw(!showPw)}>
              <Image
                resizeMode="contain"
                source={showPw ? allImage.eye : allImage.eyeclose}
                style={styles.styleImg1}
              />
            </CustomButton>
          </View>
          <View
            style={[
              styles.TextInputContainer,
              errorData.password_confirmation && {
                borderColor: allColor.errorData,
              },
            ]}>
            <TextInput
              placeholder="VERIFY PASSWORD"
              placeholderTextColor={allColor.darkGrey}
              secureTextEntry={showPw1}
              value={formData.password_confirmation}
              onChangeText={password_confirmation => {
                setFormData({...formData, password_confirmation});
                setErrorData({...errorData, password_confirmation: false});
              }}
              error={errorData.password_confirmation}
              onSubmitEditing={password_confirmation => {
                setErrorData({
                  ...errorData,
                  password_confirmation: isEmpty(
                    formData.password_confirmation,
                  ),
                });
              }}
              onBlur={password_confirmation => {
                setErrorData({
                  ...errorData,
                  password_confirmation: isEmpty(
                    formData.password_confirmation,
                  ),
                });
              }}
              style={styles.styleTxtInput1}
            />
            <CustomButton onPress={() => setShowPw1(!showPw1)}>
              <Image
                resizeMode="contain"
                source={showPw1 ? allImage.eye : allImage.eyeclose}
                style={styles.styleImg1}
              />
            </CustomButton>
          </View>
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={styles.containerB}>
          <CustomButton
            isLoading={loading}
            isRectangle
            text="SUBMIT"
            onPress={resetPw}
          />
        </View>
      )}
    </View>
  );
};

export default ResetPassword;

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
  containerB: {...globalStyle.itemInBottom},
  TextInputContainer: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(2),
    ...globalStyle.spaceRowItem,
  },
  styleTxtInput1: {
    height: hp(7),
    width: wp(70),
    color: 'black',
    fontFamily: allFont.fontSfUiRegular,
    fontSize: wp(3.2),
  },
  styleImg1: {height: wp(5), width: wp(5)},
});
