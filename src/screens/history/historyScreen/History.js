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
  RefreshControl,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import HistoryCard from '../../../component/card/HistoryCard';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import NoData from '../../../component/Nodata';
import {isEmpty, isObject} from 'lodash';

const History = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {history: state.history, profile: state.profile};
  });

  const [selectTabs, setSelectTabs] = useState(true);
  const loadData = (page = 1) => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/history',
        params: {page: page, status: selectTabs ? 'ongoing' : 'completed'},
        attempt: 'HISTORY_FETCHING_DATA_ATTEMPT',
        success: 'HISTORY_FETCHING_DATA_SUCCESS',
        failure: 'HISTORY_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: () => console.log('hello'),
        failureInternalState: () => console.log('adf'),
        multipartFormData: false,
      }),
    );
  };
  useEffect(() => {
    isEmpty(store.profile.response) && navigation.navigate('Login');

    loadData();
  }, [selectTabs]);
  return (
    <View style={styles.container}>
      <HeaderTop
        text="History"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />
      {!isEmpty(store.profile.response) ? (
        <>
          <View style={styles.container1}>
            <TouchableOpacity
              onPress={() => setSelectTabs(true)}
              style={{
                ...styles.container2,
                borderBottomWidth: selectTabs ? 4 : 0,
              }}>
              <Text style={styles.styleTxt}>Upcoming</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectTabs(false)}
              style={{
                ...styles.container2,
                borderBottomWidth: selectTabs ? 0 : 4,
              }}>
              <Text style={styles.styleTxt}>Completed</Text>
            </TouchableOpacity>
          </View>
          <View style={{flex: 1}}>
            <FlatList
              refreshControl={
                <RefreshControl
                  onRefresh={() => loadData()}
                  refreshing={store.history.isFetching}></RefreshControl>
              }
              onEndReachedThreshold={0.1}
              onEndReached={() => {
                if (store.history?.response?.data?.next_page_url == null) {
                } else {
                  loadData(
                    parseInt(store.history?.response?.data?.current_page) + 1,
                  );
                }
              }}
              contentContainerStyle={{paddingBottom: wp(10)}}
              ListEmptyComponent={
                <View
                  style={{
                    flex: 1,
                    height: hp(70),
                    justifyContent: 'center',
                  }}>
                  <NoData></NoData>
                </View>
              }
              showsVerticalScrollIndicator={false}
              data={store.history?.response?.data?.data}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View>
                  <HistoryCard
                    item={item}
                    onPress={() =>
                      actions(
                        allActions(null, {
                          method: 'get',
                          endPoint:
                            'api/qr-generate/' +
                            item.booking_id +
                            '?booking_id=' +
                            item.booking_id,
                          attempt: 'HISTORY_DETAIL_FETCHING_DATA_ATTEMPT',
                          success: 'HISTORY_DETAIL_FETCHING_DATA_SUCCESS',
                          failure: 'HISTORY_DETAIL_FETCHING_DATA_FAILURE',
                          navigateTo: null,
                          saveBearerToken: false,
                          successInternalState: () => {
                            navigation.navigate('HistoryDetails', item);
                          },
                          failureInternalState: () => console.log('adf'),
                          multipartFormData: false,
                        }),
                      )
                    }
                  />
                </View>
              )}
            />
          </View>
        </>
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

export default History;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {...globalStyle.itemInRow, marginTop: hp(1)},
  container2: {
    width: wp(50),
    height: hp(7),
    borderColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  styleTxt: {fontFamily: allFont.fontSfUiSemiBold, fontSize: wp(4)},
});
