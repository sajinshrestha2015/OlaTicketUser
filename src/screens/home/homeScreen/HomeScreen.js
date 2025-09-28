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

const HomeScreen = ({navigation}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {dashboard: state.dashboard, event: state.event};
  });
  const scrollRef = useRef();
  const loadData = () => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/categories',
        attempt: 'CATEGORY_FETCHING_DATA_ATTEMPT',
        success: 'CATEGORY_FETCHING_DATA_SUCCESS',
        failure: 'CATEGORY_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: () => console.log('hello'),
        failureInternalState: () => console.log('adf'),
        multipartFormData: false,
      }),
    );
  };
  useEffect(() => {
    const bh = BackHandler.addEventListener('hardwareBackPress', () => {
      return navigation.isFocused();
    });
    loadData();

    return () => {
      console.warn('hello therer');
      bh.remove();
    };
  }, []);
  const [selectCategory, setSelectCategory] = useState(
    isEmpty(store.dashboard.category?.categories)
      ? 1
      : store.dashboard.category?.categories[0].id,
  );
  const getAllCategory = (catid = -1, catname = 'Featured') => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint: 'api/category-events/' + catid,
        attempt: 'VIEW_CATEGORY_WISE_FETCHING_DATA_ATTEMPT',
        success: 'VIEW_CATEGORY_WISE_FETCHING_DATA_SUCCESS',
        failure: 'VIEW_CATEGORY_WISE_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: () =>
          navigation.navigate('ViewAll', {id: catid, name: catname}),
        failureInternalState: () => console.log('adf'),
        multipartFormData: false,
      }),
    );
  };
  return (
    <View style={styles.container}>
      <HeaderTop
        text={allImage.logo}
        rightImg={allImage.bell1}
        onPress1={() => navigation.navigate('NotificationScreen')}
      />
      <View style={styles.container1}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          data={
            typeof store.dashboard?.category?.categories == 'object' &&
            store.dashboard?.category?.categories.filter(
              v => !isEmpty(v?.event_info),
            )
          }
          ListEmptyComponent={() => (
            <View
              style={{
                flex: 1,
                height: hp(100),
                width: wp(100),
                alignSelf: 'center',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  width: wp(75),
                  fontSize: wp(3.5),
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                We do not have any events for now.. Please come back later
              </Text>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => {
            return (
              <TouchableOpacity
                testID={('home-category-' + item?.title).toLowerCase()}
                onPress={() => {
                  const scrollLayoutData = [hp(30 + 9), hp(20 + 9)];
                  let sum = 0;
                  const scrollVal = Array.from(Array(index).keys()).map(v => {
                    if (typeof scrollLayoutData[v] == 'undefined') {
                      sum += hp(20 + 9);
                    } else {
                      sum += scrollLayoutData[v];
                    }
                  });

                  scrollRef.current?.scrollTo({
                    x: 0,
                    y: sum,
                    animated: true,
                  });
                  setSelectCategory(item?.id);
                }}
                style={{
                  ...styles.container2,
                  borderBottomWidth: item?.id === selectCategory ? 4.5 : 0,
                }}>
                <Text
                  style={{
                    ...styles.styleTxt,
                    color: selectCategory === item?.id ? 'black' : '#504E4E',
                  }}>
                  {item?.title}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <ScrollView
        ref={scrollRef}
        refreshControl={
          <RefreshControl
            onRefresh={() => loadData()}
            refreshing={
              store.dashboard.isFetching || store.event.isFetching
            }></RefreshControl>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(20)}}>
        {typeof store.dashboard?.category?.categories == 'object' &&
          store.dashboard?.category?.categories
            .filter(v => !isEmpty(v?.event_info))
            .map((v, i) => {
              if (i == 0) {
                return (
                  <View style={{minHeight: hp(39)}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Text
                        testID={(
                          'home-category-title-' + v?.title
                        ).toLowerCase()}
                        style={styles.styleTxt1}>
                        {v?.title}
                      </Text>
                      <TouchableOpacity
                        testID={(
                          'home-category-viewall-' + v?.title
                        ).toLowerCase()}
                        style={{paddingHorizontal: wp(2)}}
                        onPress={() => {
                          getAllCategory(v?.id, v?.title);
                        }}>
                        <Text style={styles.styleTxt1}>View All</Text>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.containerA}>
                      <Swiper
                        loop={false}
                        activeDotStyle={styles.styleActiveDot}
                        dotStyle={styles.styleDot}>
                        {v?.event_info.map((item, index) => {
                          return (
                            <TouchableOpacity
                              testID={(
                                'home-category-result-card-' + index
                              ).toLowerCase()}
                              key={index}
                              onPress={() => {
                                actions(
                                  allActions(null, {
                                    method: 'get',
                                    endPoint:
                                      'api/event-detail/' +
                                      item?.id +
                                      '?event_id=' +
                                      item?.id,
                                    attempt:
                                      'EVENT_DETAIL_FETCHING_DATA_ATTEMPT',
                                    success:
                                      'EVENT_DETAIL_FETCHING_DATA_SUCCESS',
                                    failure:
                                      'EVENT_DETAIL_FETCHING_DATA_FAILURE',
                                    navigateTo: null,
                                    saveBearerToken: false,
                                    successInternalState: res =>
                                      navigation.navigate('HomeDetails', {
                                        ...res,
                                        type: false,
                                      }),
                                    failureInternalState: () =>
                                      console.log('adf'),
                                    multipartFormData: false,
                                  }),
                                );
                              }}>
                              <Image
                                source={{uri: item?.image_url}}
                                style={styles.styleImg}
                                resizeMode="cover"
                              />
                            </TouchableOpacity>
                          );
                        })}
                      </Swiper>
                    </View>
                  </View>
                );
              } else if (i == 1) {
                return (
                  <View style={{minHeight: hp(29)}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Text
                        testID={(
                          'home-category-title-' + v?.title
                        ).toLowerCase()}
                        style={styles.styleTxt1}>
                        {v?.title}
                      </Text>
                      <TouchableOpacity
                        testID={(
                          'home-category-viewall-' + v?.title
                        ).toLowerCase()}
                        style={{paddingHorizontal: wp(2)}}
                        onPress={() => {
                          getAllCategory(v?.id, v?.title);
                        }}>
                        <Text style={styles.styleTxt1}>View All</Text>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.containerB}>
                      <Swiper
                        loop={false}
                        activeDotStyle={styles.styleActiveDot}
                        dotStyle={styles.styleDot}>
                        {v?.event_info.map((item, index) => {
                          return (
                            <TouchableOpacity
                              testID={(
                                'home-category-result-card-' + index
                              ).toLowerCase()}
                              key={index}
                              onPress={() => {
                                actions(
                                  allActions(null, {
                                    method: 'get',
                                    endPoint:
                                      'api/event-detail/' +
                                      item?.id +
                                      '?event_id=' +
                                      item?.id,
                                    attempt:
                                      'EVENT_DETAIL_FETCHING_DATA_ATTEMPT',
                                    success:
                                      'EVENT_DETAIL_FETCHING_DATA_SUCCESS',
                                    failure:
                                      'EVENT_DETAIL_FETCHING_DATA_FAILURE',
                                    navigateTo: null,
                                    saveBearerToken: false,
                                    successInternalState: res =>
                                      navigation.navigate('HomeDetails', {
                                        ...res,
                                        type: false,
                                      }),
                                    failureInternalState: () =>
                                      console.log('adf'),
                                    multipartFormData: false,
                                  }),
                                );
                              }}>
                              <Image
                                source={{uri: item?.image_url}}
                                style={styles.styleImg1}
                              />
                            </TouchableOpacity>
                          );
                        })}
                      </Swiper>
                    </View>
                  </View>
                );
              } else {
                return (
                  <View style={{minHeight: hp(29)}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Text
                        style={styles.styleTxt1}
                        testID={(
                          'home-category-title-' + v?.title
                        ).toLowerCase()}>
                        {v?.title}
                      </Text>
                      <TouchableOpacity
                        testID={(
                          'home-category-viewall-' + v?.title
                        ).toLowerCase()}
                        style={{paddingHorizontal: wp(2)}}
                        onPress={() => {
                          getAllCategory(v?.id, v?.title);
                        }}>
                        <Text style={styles.styleTxt1}>View All</Text>
                      </TouchableOpacity>
                    </View>
                    <FlatList
                      horizontal={true}
                      showsHorizontalScrollIndicator={false}
                      data={v?.event_info}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item, index}) => (
                        <View style={{width: wp(55), paddingRight: wp(2)}}>
                          <HomeCard
                            item={item}
                            testID={(
                              'home-category-result-card-' + index
                            ).toLowerCase()}
                            onPress={() =>
                              actions(
                                allActions(null, {
                                  method: 'get',
                                  endPoint:
                                    'api/event-detail/' +
                                    item?.id +
                                    '?event_id=' +
                                    item?.id,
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
                                  failureInternalState: () =>
                                    console.log('adf'),
                                  multipartFormData: false,
                                }),
                              )
                            }
                          />
                        </View>
                      )}
                    />
                  </View>
                );
              }
            })}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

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
