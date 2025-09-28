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
  ScrollView,
  RefreshControl,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import NotificationCard from '../../../component/card/NotificationCard';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import NoData from '../../../component/Nodata';
import {isEmpty} from 'lodash';

const NotificationScreen = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {profile: state.profile};
  });
  const [loading, setLoading] = useState(false);

  const loadData = (page = 1) => {
    setLoading(true);
    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/notification',
        params: {page},
        attempt: 'NOTIFICATION_FETCHING_DATA_ATTEMPT',
        success: 'NOTIFICATION_FETCHING_DATA_SUCCESS',
        failure: 'NOTIFICATION_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: () => {
          setLoading(false);
          console.log('hello');
        },
        failureInternalState: () => {
          setLoading(false);
        },
        multipartFormData: false,
      }),
    );
  };
  useEffect(() => {
    loadData();
  }, []);
  return (
    <View style={styles.container}>
      <HeaderTop
        text=" Notification"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />
      {!isEmpty(store.profile.response) ? (
        <View style={{flex: 1}}>
          <FlatList
            refreshControl={
              <RefreshControl
                onRefresh={loadData}
                refreshing={loading}></RefreshControl>
            }
            onEndReachedThreshold={0.1}
            onEndReached={() => {
              if (store?.profile?.noti?.next_page_url != null) {
                loadData(parseInt(store?.profile?.noti?.current_page) + 1);
              }
            }}
            ListEmptyComponent={<NoData></NoData>}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              isEmpty(store?.profile?.noti?.data)
                ? {
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }
                : {paddingBottom: hp(2)}
            }
            data={store?.profile?.noti?.data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <View>
                <NotificationCard
                  item={item}
                  onPress={() => {
                    if (!isEmpty(item.event_info)) {
                      setLoading(true);

                      actions(
                        allActions(null, {
                          method: 'get',
                          endPoint:
                            'api/event-detail/' +
                            item.event_info.id +
                            '?event_id=' +
                            item.event_info.id,
                          attempt: 'EVENT_DETAIL_FETCHING_DATA_ATTEMPT',
                          success: 'EVENT_DETAIL_FETCHING_DATA_SUCCESS',
                          failure: 'EVENT_DETAIL_FETCHING_DATA_FAILURE',
                          navigateTo: null,
                          saveBearerToken: false,
                          successInternalState: res => {
                            setLoading(false);
                            navigation.navigate('HomeDetails', {
                              ...res,
                              type: false,
                            });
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
                />
              </View>
            )}
          />
        </View>
      ) : (
        <>
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={{
              flex: 1,
              height: hp(70),
              justifyContent: 'center',
            }}>
            <NoData text="Please Log In"></NoData>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
});
