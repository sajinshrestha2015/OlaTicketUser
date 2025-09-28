import React, {useEffect, useState} from 'react';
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
  Dimensions,
  RefreshControl,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';

import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import EditProfileComponent from '../../../component/profile/EditProfileComponent';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {isEmpty} from 'lodash';
import {CustomAlert} from '../../../functions/HelperFunction';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {PERMISSIONS, request} from 'react-native-permissions';

const gender = ['Male', 'Female', 'Others'];
const MyProfile = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {profile: state.profile};
  });
  const loadData = () => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/profile',
        attempt: 'PROFILE_FETCHING_DATA_ATTEMPT',
        success: 'PROFILE_FETCHING_DATA_SUCCESS',
        failure: 'PROFILE_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: response => {
          console.log('res', response);
          setFormData({
            name: response?.user_detail?.name,
            email: response?.user_detail?.email,
            user_id: response?.user_detail?.id,
            gender: response?.user_detail?.user_info?.gender,
            phone: response?.user_detail?.user_info?.phone,
            address: response?.user_detail?.user_info?.address,
            // detail:response?.user_detail,
            password: '',
            password_confirmation: '',
            image: response?.user_detail?.user_info?.image_url,
          });
          setSelectGender(response?.user_detail?.user_info?.gender);
        },
        failureInternalState: () => console.log('adf'),
        multipartFormData: false,
      }),
    );
  };
  useEffect(() => {
    loadData();
  }, []);

  const uploadImage = async (camera = true) => {
    const status = await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA,
    );
    const picker = camera ? launchCamera : launchImageLibrary;

    picker({
      mediaType: 'photo',
      includeBase64: true,
      quality: 0.2,
    })
      .then(data => {
        console.log(data);
        const formdataImg = new FormData();
        formdataImg.append('image', {
          ...data.assets[0],
          name: data.assets[0].fileName,
        });
        formdataImg.append('user_id', store.profile?.response?.id);
        setLoading(true);

        actions(
          allActions(formdataImg, {
            method: 'post',
            endPoint: '/api/profile-image',
            attempt: 'UPLOAD_IMAGE_FETCHING_DATA_ATTEMPT',
            success: 'UPLOAD_IMAGE_FETCHING_DATA_SUCCESS',
            failure: 'UPLOAD_IMAGE_FETCHING_DATA_FAILURE',
            navigateTo: null,
            saveBearerToken: false,
            successInternalState: () => {
              setLoading(false);
            },
            failureInternalState: () => {
              setLoading(false);
            },
            multipartFormData: true,
          }),
        );
      })
      .catch(err => console.log(err));
  };
  const [loading, setLoading] = useState(false);

  const [editable, setEditable] = useState(false);
  const [selectGender, setSelectGender] = useState(null);

  const [formData, setFormData] = useState({
    name: store?.profile?.response?.name,
    email: store?.profile?.response?.email,
    user_id: store?.profile?.response?.id,
    gender: store?.profile?.response?.user_info?.gender,
    phone: store?.profile?.response?.user_info?.phone,
    address: store?.profile?.response?.user_info?.address,
    // detail:store?.profile?.response,
    password: '',
    password_confirmation: '',
    image: store?.profile?.response?.user_info?.image_url,
  });
  const [errorData, setErrorData] = useState({
    name: false,
    email: false,
    user_id: false,
    gender: false,
    phone: false,
    address: false,
    // detail:store?.profile?.response,
    // password:store?.profile?.response,
    // password_confirmation:store?.profile?.response,
    image: false,
  });
  return (
    <View style={styles.container}>
      <View style={styles.styleHeader}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image
            resizeMode="contain"
            source={allImage.back}
            style={styles.styleHeaderImg}
          />
        </TouchableOpacity>
        <Text style={styles.styleHeaderTxt}>Profile</Text>
        <CustomButton
          onPress={() => setEditable(true)}
          text={editable ? '' : 'Edit'}
          textOverride={styles.styleHeaderTxt1}
        />
      </View>

      <KeyboardAwareScrollView
        refreshControl={
          <RefreshControl
            onRefresh={loadData}
            refreshing={store.profile.isFetching}></RefreshControl>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container2}>
          <Image
            source={
              isEmpty(store?.profile?.response?.user_info?.image)
                ? allImage.logo
                : {uri: store?.profile?.response?.user_info?.image_url}
            }
            style={styles.styleImg2}
            resizeMode={
              isEmpty(store?.profile?.response?.user_info?.image)
                ? 'center'
                : 'cover'
            }
          />
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                'Upload Image',
                'Use to upload image',
                [
                  {
                    text: 'Gallery',
                    onPress: () => {
                      uploadImage(false);
                    },
                  },
                  {
                    text: 'Camera',
                    onPress: () => {
                      uploadImage(true);
                    },
                  },
                ],
                {cancelable: true},
              );
            }}
            style={styles.container1}>
            {loading ? (
              <ActivityIndicator
                size={'small'}
                color="black"></ActivityIndicator>
            ) : (
              <Image
                resizeMode="contain"
                source={allImage.cameraIcon}
                style={styles.styleImg1}
              />
            )}
          </TouchableOpacity>

          {/* <View style={styles.container3}>
            {!editable && (
              <View style={styles.container4}>
                <Image
                  resizeMode="contain"
                  style={styles.styleImg3}
                  source={allImage.dollar}
                />
                <Text style={styles.styleTxt1}>180 PTS</Text>
              </View>
            )}
          </View> */}
          <EditProfileComponent
            isEditable={editable}
            value={formData.name}
            onChangeText={name => {
              setFormData({...formData, name});
              setErrorData({...errorData, name: false});
            }}
            error={errorData.name}
            onSubmitEditing={name => {
              setErrorData({...errorData, name: isEmpty(formData.name)});
            }}
            onBlur={name => {
              setErrorData({...errorData, name: isEmpty(formData.name)});
            }}
            title="Full Name"
            placeholder={'Name'}
            onDelete={() => setFormData({...formData, name: ''})}
          />

          <View>
            <Menu>
              <MenuTrigger>
                <View style={styles.containerA}>
                  <View style={styles.containerA1}>
                    <Text style={styles.styleTxtA}>Gender</Text>

                    {editable && (
                      <Image
                        resizeMode="contain"
                        source={allImage.edit}
                        style={styles.styleImgA}
                      />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.styleMenuTxt1A,
                      selectGender === 'female'
                        ? {color: allColor.textGrey}
                        : {color: 'black'},
                    ]}>
                    {selectGender}
                  </Text>
                </View>
              </MenuTrigger>

              <MenuOptions optionsContainerStyle={styles.styleMenu1A}>
                {gender.map((item, index) => (
                  <MenuOption
                    onSelect={() => {
                      setFormData({...formData, gender: item});
                      setSelectGender(item);
                    }}
                    key={index}>
                    <View style={styles.styleMenu2A}>
                      <Text style={styles.styleMenuTxtA}>{item}</Text>
                    </View>
                  </MenuOption>
                ))}
              </MenuOptions>
            </Menu>
          </View>

          <EditProfileComponent
            isEditable={editable}
            value={formData.phone}
            onChangeText={phone => {
              setFormData({...formData, phone});
              setErrorData({...errorData, phone: false});
            }}
            error={errorData.phone}
            onSubmitEditing={phone => {
              setErrorData({...errorData, phone: isEmpty(formData.phone)});
            }}
            onBlur={phone => {
              setErrorData({...errorData, phone: isEmpty(formData.phone)});
            }}
            keyboardType="number-pad"
            title="Phone Number"
            placeholder="XXXXXXXXXX"
            onDelete={() => setFormData({...formData, phone: ''})}
          />
          <EditProfileComponent
            isEditable={false}
            keyboardType="email-address"
            title="Email Address"
            value={formData.email}
            placeholder="xxxxxx@xxxxx.com"
          />

          {editable && (
            <CustomButton
              isLoading={store.profile.isFetching || loading}
              onPress={() => {
                let errors = {
                  ...errorData,
                  name: isEmpty(formData.name),
                  phone: isEmpty(formData.phone),
                };
                if (Object.values(errors).includes(true)) {
                  setErrorData(errors);
                  CustomAlert('Validation Errors');
                } else {
                  setLoading(true);
                  actions(
                    allActions(formData, {
                      method: 'post',
                      endPoint: 'api/profile-update',
                      attempt: 'UPDATE_PROFILE_FETCHING_DATA_ATTEMPT',
                      success: 'UPDATE_PROFILE_FETCHING_DATA_SUCCESS',
                      failure: 'UPDATE_PROFILE_FETCHING_DATA_FAILURE',
                      navigateTo: null,
                      saveBearerToken: false,
                      successInternalState: () => {
                        setLoading(false);
                        CustomAlert('Successfully Updated', 'success');
                        setEditable(false);
                      },
                      failureInternalState: () => {
                        setLoading(false);
                        console.log('adf');
                      },
                      multipartFormData: false,
                    }),
                  );
                }
              }}
              isRectangle
              text="Update"
              styleOverride={styles.styleB}
            />
          )}
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default MyProfile;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  styleHeader: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    borderColor: allColor.borderDarkColor,
    height: hp(10),
    width: wp(100),
    backgroundColor: allColor.theme,
  },
  styleHeaderImg: {height: wp(5), width: wp(5), tintColor: 'white'},
  styleHeaderTxt: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(5),
    color: 'white',
  },
  styleHeaderTxt1: {
    color: 'white',
    fontSize: wp(4),
    fontFamily: allFont.fontSfUiBold,
  },
  container1: {
    marginLeft: wp(20),
    marginTop: hp(-5),
  },

  styleImg1: {height: wp(9), width: wp(9), borderRadius: wp(9)},
  container2: {alignItems: 'center', marginTop: hp(4)},
  styleImg2: {height: wp(30), width: wp(30), borderRadius: wp(30)},

  styleB: {marginTop: hp(5), width: wp(80)},
  container3: {alignItems: 'center', marginTop: hp(3)},
  container4: {...globalStyle.itemInRow},
  styleImg3: {height: wp(7), width: wp(7)},
  styleTxt1: {
    fontFamily: allFont.fontSfUiBold,
    color: allColor.theme,
    marginLeft: wp(4),
  },

  containerA: {
    height: hp(8.5),
    width: wp(76),
    borderWidth: 1,
    borderRadius: wp(2),
    paddingHorizontal: wp(3),
    borderColor: allColor.theme,
    marginTop: hp(3),
    paddingVertical: wp(2),
  },
  containerA1: {...globalStyle.spaceRowItem, width: wp(68)},

  styleImgA: {height: wp(5), width: wp(5)},

  styleMenu1A: {
    marginTop: hp(10),
    width: wp(25),
    height: hp(14),
    position: 'absolute',
    marginLeft: wp(50),
  },
  styleMenu2A: {
    height: hp(3.5),
    borderBottomWidth: 1,
    alignItems: 'center',
    borderColor: allColor.borderLightColor,
  },
  styleMenuTxtA: {
    fontFamily: allFont.fontSfUiMedium,
  },
  styleMenuTxt1A: {
    fontFamily: allFont.fontSfUiMedium,
    marginLeft: wp(1),
    marginTop: hp(1),
    marginBottom: hp(2),
  },
  styleMenuImgA: {
    height: wp(4),
    width: wp(4),
    marginRight: wp(4),
    tintColor: allColor.black,
  },
});
