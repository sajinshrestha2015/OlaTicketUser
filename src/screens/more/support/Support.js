import React, {useEffect, useState} from 'react';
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
  TextInput,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import SupportCard from '../../../component/card/SupportCard';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {isEmpty} from 'lodash';
import {CustomAlert} from '../../../functions/HelperFunction';

const supportDatas = [
  {
    uploaderTime: 'Yesterday',
    inprogress: true,
    time: 'yesterday',
  },
  {
    uploaderTime: 'Jan 15',
    inprogress: false,
    time: 'yesterday',
  },
  {
    uploaderTime: 'Yesterday',
    inprogress: false,
    time: 'yesterday',
  },
];
const Support = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {profile: state.profile, support: state.support};
  });
  const [formData, setFormData] = useState({
    added_by: store.profile.response.id,
    title: '',
    msg: '',
  });
  const [errorData, setErrorData] = useState({
    added_by: store.profile.response.id,
    title: '',
    msg: '',
  });
  const [loading, setLoading] = useState(false);

  const loadData = page => {
    setLoading(true);

    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/support',
        attempt: 'LIST_SUPPORT_FETCHING_DATA_ATTEMPT',
        success: 'LIST_SUPPORT_FETCHING_DATA_SUCCESS',
        failure: 'LIST_SUPPORT_FETCHING_DATA_FAILURE',
        params: {page},
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: () => {
          setLoading(false);
          console.log('hello');
        },
        failureInternalState: () => {
          setLoading(false);
          console.log('adf');
        },
        multipartFormData: false,
      }),
    );
  };

  useEffect(() => {
    loadData();
  }, []);
  const [openMessage, setOpenMessage] = useState(false);
  return (
    <View style={styles.container}>
      <HeaderTop
        text="Support"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
        rightImg={allImage.supportPlus}
        onPress1={() => setOpenMessage(true)}
        imgOverride1={styles.styleHeader}
      />

      <FlatList
        refreshControl={
          <RefreshControl
            onRefresh={loadData}
            refreshing={loading}></RefreshControl>
        }
        showsVerticalScrollIndicator={false}
        onEndReachedThreshold={0.1}
        onEndReached={() => {
          if (!isEmpty(store?.support?.response?.support?.next_page_url)) {
            loadData(
              parseInt(store?.support?.response?.support?.current_page) + 1,
            );
          }
        }}
        contentContainerStyle={{paddingBottom: hp(2)}}
        data={store?.support?.response?.support?.data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <View>
            <SupportCard
              item={item}
              onPress={() => navigation.navigate('SupportDetails', item)}
              uploaderTime={item.uploaderTime}
              inprogress={item.inprogress}
              time={item.time}
            />
          </View>
        )}
      />

      <Modal
        visible={openMessage}
        onRequestClose={() => {
          setOpenMessage(false);
        }}>
          <SafeAreaView style={{flex:1,}}>
        <ScrollView contentContainerStyle={styles.styleModalM}>
          <HeaderTop
            text="Message"
            backArrow={allImage.back}
            onPress={() => setOpenMessage(false)}
          />
          <View style={styles.styleModalM1}>
            <TextInput
              placeholderTextColor={allColor.textGrey}
              placeholder="Title"
              value={formData.title}
              onChangeText={title => {
                setFormData({...formData, title});
                setErrorData({...errorData, title: false});
              }}
              error={errorData.title}
              onSubmitEditing={title => {
                setErrorData({...errorData, title: isEmpty(formData.title)});
              }}
              onBlur={title => {
                setErrorData({...errorData, title: isEmpty(formData.title)});
              }}
              style={[
                styles.styleModalTxtInputM,
                errorData.title && {borderColor: allColor.errorData},
              ]}
            />

            <TextInput
              placeholderTextColor={allColor.textGrey}
              placeholder="Type a message"
              multiline={true}
              value={formData.msg}
              onChangeText={msg => {
                setFormData({...formData, msg});
                setErrorData({...errorData, msg: false});
              }}
              onSubmitEditing={msg => {
                setErrorData({...errorData, msg: isEmpty(formData.msg)});
              }}
              onBlur={msg => {
                setErrorData({...errorData, msg: isEmpty(formData.msg)});
              }}
              style={[
                styles.styleModalTxtInputM1,
                errorData.msg && {borderColor: allColor.errorData},
              ]}
            />
          </View>
        </ScrollView>
        <CustomButton
          isLoading={loading}
          isRectangle
          text="SUBMIT"
          onPress={() => {
            let errors = {
              ...errorData,
              title: isEmpty(formData.title),
              msg: isEmpty(formData.msg),
            };
            if (Object.values(errors).includes(true)) {
              setErrorData(errors);
              CustomAlert('Validation Errors');
            } else {
              setLoading(true);
              actions(
                allActions(formData, {
                  method: 'post',
                  endPoint: '/api/support-create',
                  attempt: 'SUBMIT_SUPPORT_FETCHING_DATA_ATTEMPT',
                  success: 'SUBMIT_SUPPORT_FETCHING_DATA_SUCCESS',
                  failure: 'SUBMIT_SUPPORT_FETCHING_DATA_FAILURE',
                  navigateTo: null,
                  saveBearerToken: false,
                  successInternalState: res => {
                    setLoading(false);
                    setFormData({
                      added_by: store.profile.response.id,
                      title: '',
                      msg: '',
                    });
                    loadData();
                    CustomAlert(res.message, 'success');
                    setOpenMessage(false);
                  },
                  failureInternalState: () => {
                    setLoading(false);
                  },
                }),
              );
            }
          }}
        />
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default Support;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  styleHeader: {height: wp(7), width: wp(7)},

  styleModalM: {flex: 1},
  styleModalM1: {marginHorizontal: wp(4), marginTop: hp(3)},
  styleModalB: {...globalStyle.itemInBottom},
  styleModalTxtInputM: {
    ...globalStyle.txtInputStyle,
    backgroundColor: allColor.colorWhite,
    fontFamily: allFont.fontSfUiMedium,
  },
  styleModalTxtInputM1: {
    ...globalStyle.txtInputStyle,
    textAlignVertical: 'top',
    backgroundColor: allColor.colorWhite,
    fontFamily: allFont.fontSfUiMedium,
    height: hp(25),
    marginTop: hp(4),
  },
});
