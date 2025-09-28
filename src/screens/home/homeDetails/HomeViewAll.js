import React, {useEffect, useRef, useState} from 'react';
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
  BackHandler,
} from 'react-native';
import Swiper from 'react-native-swiper';

import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import HomeCard from '../../../component/card/HomeCard';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {isEmpty} from 'lodash';

const tabDatas = [
  'All Categories',
  'Events',
  'Movies',
  'Flights ',
  'Bus Tickets',
];

const featuredEventImages = [allImage.imgMusic, allImage.imgM1, allImage.imgM];
const musicEventImages = [allImage.imgH, allImage.imgM1, allImage.imgM];

const HomeViewAll = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {dashboard: state.dashboard};
  });
  const scrollRef = useRef();
  const loadData = (page = 1) => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/category-events/' + route?.params?.id,
        attempt: 'VIEW_CATEGORY_WISE_FETCHING_DATA_ATTEMPT',
        success: 'VIEW_CATEGORY_WISE_FETCHING_DATA_SUCCESS',
        failure: 'VIEW_CATEGORY_WISE_FETCHING_DATA_FAILURE',
        navigateTo: null,
        params: {page},
        saveBearerToken: false,
        successInternalState: () =>
          navigation.navigate('ViewAll', route?.params),
        failureInternalState: () => console.log('adf'),
        multipartFormData: false,
      }),
    );
  };
  useEffect(() => {
    loadData();
  }, []);
  const [selectCategory, setSelectCategory] = useState(
    isEmpty(store.dashboard.category?.categories)
      ? 1
      : store.dashboard.category?.categories[0].id,
  );
  return (
    <View style={styles.container}>
      <HeaderTop
        onPress={() => navigation.goBack()}
        backArrow={allImage.back}
        text={route?.params?.name}
        rightImg={allImage.bell1}
        onPress1={() => navigation.navigate('NotificationScreen')}
      />
      <FlatList
        horizontal={false}
        refreshControl={
          <RefreshControl
            onRefresh={loadData}
            refreshing={store.dashboard.isFetching}></RefreshControl>
        }
        onEndReachedThreshold={0.1}
        onEndReached={() => {
          if (store.dashboard.categoryData.next_page_url) {
            loadData(parseInt(props.dashboard.categoryData.current_page) + 1);
          }
        }}
        showsHorizontalScrollIndicator={false}
        data={store.dashboard?.categoryData?.data}
        contentContainerStyle={{marginRight: wp(4), paddingBottom: wp(10)}}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <HomeCard
            item={item}
            onPress={() =>
              actions(
                allActions(null, {
                  method: 'get',
                  endPoint:
                    'api/event-detail/' + item.id + '?event_id=' + item.id,
                  attempt: 'EVENT_DETAIL_FETCHING_DATA_ATTEMPT',
                  success: 'EVENT_DETAIL_FETCHING_DATA_SUCCESS',
                  failure: 'EVENT_DETAIL_FETCHING_DATA_FAILURE',
                  navigateTo: null,
                  saveBearerToken: false,
                  successInternalState: res =>
                    navigation.navigate('HomeDetails', {
                      ...res,
                      type: false,
                    }),
                  failureInternalState: () => console.log('adf'),
                  multipartFormData: false,
                }),
              )
            }
          />
        )}
      />
    </View>
  );
};

export default HomeViewAll;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginTop: hp(2)},
  container2: {
    marginLeft: wp(4),
    borderColor: allColor.theme,
    height: hp(4.2),
    marginRight: wp(1),
  },
  styleTxt: {
    textTransform: 'capitalize',
    fontSize: wp(3.8),
    fontFamily: allFont.fontSfUiSemiBold,
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    marginLeft: wp(4),
    textTransform: 'capitalize',
    marginTop: hp(3),
    fontSize: wp(4.4),
    fontWeight: 'bold',
    color: 'black',
  },
  styleImg: {
    height: hp(28),
    width: wp(92),
  },
  styleImg1: {
    height: hp(17),
    width: wp(92),
  },
  styleActiveDot: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(3),
    backgroundColor: allColor.theme,
  },
  styleDot: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(3),
    backgroundColor: 'white',
  },
  containerA: {
    height: hp(30),
    marginTop: hp(1.5),
    marginHorizontal: wp(4),
  },
  containerB: {
    height: hp(18),
    marginTop: hp(1.5),
    marginHorizontal: wp(4),
  },
});
