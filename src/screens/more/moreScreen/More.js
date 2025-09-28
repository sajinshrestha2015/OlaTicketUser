import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  FlatList,
  View,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import {allActions} from '../../../redux/AllAction';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {isEmpty, isObject} from 'lodash';
import NoData from '../../../component/Nodata';

const More = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {profile: state.profile};
  });
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [chooseBtn, setChooseBtn] = useState(true);

  const Tabs = (image, text, onPress) => {
    return (
      <CustomButton onPress={onPress} styleOverride={styles.styleTabs}>
        <View style={styles.styleTabs1}>
          <Image
            resizeMode="contain"
            style={styles.styleTabsImg}
            source={image}
          />
          <Text style={styles.styleTabsTxt}>{text}</Text>
        </View>
        <Image
          resizeMode="contain"
          style={styles.styleTabsImg1}
          source={allImage.RightArrow}
        />
      </CustomButton>
    );
  };

  return (
    <View style={styles.container}>
      <HeaderTop text="More" />
      {!isEmpty(store.profile.response) ? (
        <View>
          {Tabs(allImage.user, 'My Profile', () =>
            navigation.navigate('MyProfile'),
          )}
          {Tabs(allImage.support, 'Support', () =>
            navigation.navigate('Support'),
          )}
          {Tabs(allImage.deactivate, 'Delete My Account', () =>
            setShowDeactivateModal(true),
          )}
          {Tabs(allImage.logout, 'Logout', () => {
            actions(
              allActions(null, {
                method: 'get',
                endPoint: 'api/logout',
                attempt: 'LOGOUT_FETCHING_DATA_ATTEMPT',
                success: 'LOGOUT_FETCHING_DATA_SUCCESS',
                failure: 'LOGOUT_FETCHING_DATA_FAILURE',
                navigateTo: null,
                saveBearerToken: false,
                successInternalState: async () => {
                  await AsyncStorage.clear();
                  navigation.navigate('Login');
                },
                failureInternalState: async () => {
                  await AsyncStorage.clear();
                  console.log('adf');
                },
                multipartFormData: false,
              }),
            );
          })}
        </View>
      ) : (
        <>
          {Tabs(allImage.user, 'Login', () => navigation.navigate('Login'))}
          {Tabs(allImage.user, 'Register', () =>
            navigation.navigate('Register'),
          )}
        </>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={showDeactivateModal}
        onRequestClose={() => {
          setShowDeactivateModal(false);
        }}>
        <View style={styles.styleModal}>
          <View style={styles.styleModal1}>
            <TouchableOpacity
              onPress={() => setShowDeactivateModal(false)}
              style={styles.styleModalT1}>
              <Image
                resizeMode="contain"
                source={allImage.close}
                style={styles.styleModalImg}
              />
            </TouchableOpacity>
            <Text style={styles.styleModalTxt}>
              Do you want to delete your account?
            </Text>
            <Text>
              After deleting account you won't be able to access your account
              again.. All that related to your account will be erased
              permanently
            </Text>

            <View style={styles.styleModalT3}>
              <TouchableOpacity
                onPress={() => {
                  actions(
                    allActions(null, {
                      method: 'get',
                      endPoint: 'api/deactive',
                      attempt: 'DEACTIVATE_FETCHING_DATA_ATTEMPT',
                      success: 'DEACTIVATE_FETCHING_DATA_SUCCESS',
                      failure: 'DEACTIVATE_FETCHING_DATA_FAILURE',
                      navigateTo: null,
                      saveBearerToken: false,
                      successInternalState: async () => {
                        await AsyncStorage.clear();
                        setChooseBtn(true);
                        setShowDeactivateModal(false);
                        navigation.navigate('Login');
                      },
                      failureInternalState: () => console.log('adf'),
                      multipartFormData: false,
                    }),
                  );
                }}
                style={{
                  ...styles.styleModalT2,
                  borderWidth: chooseBtn ? 0 : 1,
                  backgroundColor: chooseBtn ? allColor.theme : 'white',
                }}>
                <Text
                  style={{
                    fontFamily: allFont.fontSfUiMedium,
                    color: chooseBtn ? 'white' : 'black',
                  }}>
                  Yes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setChooseBtn(false);
                  setShowDeactivateModal(false);
                }}
                style={{
                  ...styles.styleModalT2,
                  borderWidth: chooseBtn ? 1 : 0,
                  backgroundColor: chooseBtn ? 'white' : allColor.theme,
                }}>
                <Text
                  style={{
                    fontFamily: allFont.fontSfUiMedium,
                    color: chooseBtn ? 'black' : 'white',
                  }}>
                  No
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default More;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},

  styleTabs: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    height: hp(8),
    borderBottomWidth: 1,
    borderColor: allColor.lightGrey,
    marginTop: hp(1),
  },
  styleTabs1: {...globalStyle.itemInRow},
  styleTabsImg: {height: wp(5), width: wp(5)},
  styleTabsImg1: {height: wp(5), width: wp(5), tintColor: allColor.textGrey},

  styleTabsTxt: {marginLeft: wp(5), fontFamily: allFont.fontSfUiMedium},

  styleModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    ...globalStyle.itemInCenter,
  },
  styleModal1: {
    backgroundColor: 'white',
    minHeight: hp(20),
    width: wp(70),
    marginHorizontal: wp(4),
    paddingHorizontal: wp(6),
    borderRadius: wp(2),
    ...globalStyle.shadow,
  },
  styleModalImg: {
    height: wp(5),
    width: wp(5),
    alignSelf: 'flex-end',
    marginTop: hp(2),
  },
  styleModalTxt: {
    marginTop: hp(2),
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.6),
  },
  styleModalT2: {
    height: hp(5),
    width: wp(20),
    borderRadius: wp(6),
    ...globalStyle.itemInCenter,
    borderColor: allColor.theme,
  },
  styleModalT3: {
    ...globalStyle.spaceRowItem,
    width: wp(45),
    alignSelf: 'center',
    marginTop: hp(3),
    marginBottom: hp(3),
  },
});
