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
} from 'react-native';
import moment from 'moment';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';
import {CustomAlert, removeTags} from '../../../functions/HelperFunction';
import {useDispatch, useSelector} from 'react-redux';
import {allActions} from '../../../redux/AllAction';
import {isEmpty, isNumber, truncate} from 'lodash';
import {useRef} from 'react';

const showDates = ['11 May', '12 May', '13 May'];
const showTimes = ['12-2 PM', '3-5 PM', '7-9 PM'];

const HomeDetails = ({navigation, route}) => {
  const actions = useDispatch();
  const store = useSelector(state => {
    return {event: state.event, profile: state.profile};
  });
  const type = route?.params?.type;
  const event_detail = isEmpty(route?.params?.event_detail)
    ? store.event.response.event_detail
    : route?.params?.event_detail;
  const user = isEmpty(route?.params?.user)
    ? store.event.response.user
    : route?.params?.user;

  const loadData = () => {
    actions(
      allActions(null, {
        method: 'get',
        endPoint:
          'api/event-detail/' +
          event_detail?.id +
          '?event_id=' +
          event_detail?.id,
        attempt: 'EVENT_DETAIL_FETCHING_DATA_ATTEMPT',
        success: 'EVENT_DETAIL_FETCHING_DATA_SUCCESS',
        failure: 'EVENT_DETAIL_FETCHING_DATA_FAILURE',
        navigateTo: null,
        saveBearerToken: false,
        successInternalState: res => {
          setSelectedTickets(
            res?.event_detail?.ticket_info?.map(v => {
              v.no_of_tickets = 0;
              return v;
            }),
          );
        },
        multipartFormData: false,
      }),
    );
  };
  useEffect(() => loadData(), []);

  const [isReadMore, setIsReadMore] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [selectTicketNumber, setSelectTicketNumber] = useState({
    index: 0,
    value: 1,
  });
  const [selectDate, setSelectDate] = useState({index: 0, value: '11 May'});
  const [showDateModal, setShowDateModal] = useState(false);
  const [selectTime, setSelectTime] = useState({
    index: 0,
    value: '9 PM Onwards',
  });
  const [requiredTicketModal, setRequiredTicketModal] = useState(false);
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [addField, setAddField] = useState(false);
  const [selectField, setSelectField] = useState([]);
  const [chooseTicketNum, setChooseTicketNum] = useState(0);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const detailsInfo = (title, value, isBorder, onPress) => {
    return (
      <View style={styles.styleF}>
        <View style={styles.styleF1}>
          <Text style={styles.styleTxtF}>{title}</Text>
        </View>
        <Text style={styles.styleTxtF}>:</Text>

        <View style={styles.styleF2}>
          <TouchableOpacity
            disabled={!isBorder}
            onPress={onPress}
            style={[
              styles.styleF3,
              {
                borderWidth: isBorder ? 1 : 0,
                paddingHorizontal: isBorder ? wp(4) : 0,
                paddingVertical: isBorder ? hp(0.3) : 0,
              },
            ]}>
            <Text style={styles.styleTxtF1}>{value}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const TicketSelectable = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          item.no_of_tickets = 1;
          if (selectField.includes(item)) {
            setSelectField(selectField.filter(v => v != item));
          } else {
            setSelectField([...selectField, item]);
          }
        }}
        key={index}
        style={styles.modalN2}>
        <View style={globalStyle.itemInRow}>
          <View
            style={{
              ...styles.modalN3,
              backgroundColor: selectField.includes(item)
                ? allColor.theme
                : 'white',
            }}>
            <View style={styles.modalN4} />
          </View>

          <View>
            <Text style={styles.modalTxtN}>
              {isEmpty(item?.kind_info?.title)
                ? 'Free'
                : item?.kind_info?.title}
            </Text>
            {/* <Text style={styles.modalTxtN1}>Ages 10 or above</Text> */}
          </View>
        </View>
        <View>
          <Text style={styles.modalTxtN2}>${item?.price}</Text>
          <Text style={styles.modalTxtN1}>per Ticket</Text>
        </View>
      </TouchableOpacity>
    );
  };
  const canBuy =
    event_detail?.ticket_info.remaining > 0 &&
    moment(event_detail?.start) > moment();
  const scrollViewRef = useRef();
  return (
    <View style={styles.container}>
      <HeaderTop
        text={truncate(event_detail?.title || '', {length: 30})}
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />
      <ScrollView
        ref={scrollViewRef}
        refreshControl={
          <RefreshControl
            onRefresh={() => loadData()}
            refreshing={store.event.isFetching}></RefreshControl>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(10)}}>
        <View style={styles.container1}>
          <Image
            source={{uri: event_detail?.image_url}}
            style={styles.styleImg}
            resizeMode="cover"
          />
          <Text style={styles.styleTxt1}>{event_detail?.title}</Text>
          <Text style={styles.styleTxt2}>
            {removeTags(event_detail?.detail)}
          </Text>
          {/* <TouchableOpacity
            onPress={() => {
              setIsReadMore(!isReadMore);
            }}>
            <Text style={styles.styleTxt3}>
              {isReadMore ? 'See Less' : 'See More'}
            </Text>
          </TouchableOpacity> */}

          {type ? (
            <View>
              {detailsInfo('Organization Name', event_detail?.email)}

              {detailsInfo(
                'Date',
                moment(event_detail?.start)
                  .utc()
                  .local()
                  .format('DD MMM, YYYY'),
              )}
              {detailsInfo('Venue', event_detail?.cat_info?.title)}
              {detailsInfo('Venue', event_detail?.eventcat_info?.subtitle)}
              {detailsInfo('Venue', event_detail?.venue)}
              {!isEmpty(event_detail?.venue_info?.address) &&
                detailsInfo('Venue Address', event_detail?.venue_info?.address)}
              {detailsInfo(
                'Time',
                moment(event_detail?.start).utc().local().format('hh:mm A'),
              )}
              {canBuy &&
                detailsInfo(
                  'Selected Ticket',
                  event_detail?.ticket_info.remaining,
                  true,
                  () => setShowTicketModal(true),
                )}
            </View>
          ) : (
            <View>
              {detailsInfo('Organization Name', event_detail?.organizer)}
              {moment(event_detail?.start).utc().local().format('DD-MM-YYYY') ==
              moment(event_detail?.end).utc().local().format('DD-MM-YYYY') ? (
                <>
                  {detailsInfo(
                    'Event Start Date',
                    `${moment(event_detail?.start)
                      .utc()
                      .local()
                      .format('DD MMM, YYYY h:mm A')} till ${moment(
                      event_detail?.end,
                    )
                      .utc()
                      .local()
                      .format('h:mm A')}`,
                    // true,
                    // () => setShowDateModal(true),
                  )}
                </>
              ) : (
                <>
                  {detailsInfo(
                    'Event Start Date',
                    moment(event_detail?.start)
                      .utc()
                      .local()
                      .format('DD MMM, YYYY HH:mm A'),
                    // true,
                    // () => setShowDateModal(true),
                  )}
                  {/* {detailsInfo(
                    'Event End Date',
                    moment(event_detail?.end)
                      .utc()
                      .local()
                      .format('DD MMM, YYYY HH:mm A'),
                    // true,
                    // () => setShowDateModal(true),
                  )} */}
                </>
              )}

              {/* {detailsInfo('Total Price', '$' + event_detail?.ticket_info.price)} */}
              {detailsInfo('Title', event_detail?.cat_info?.title)}
              {detailsInfo('Sub Title', event_detail?.eventcat_info?.subtitle)}
              {detailsInfo('Venue', event_detail?.venue)}
              {!isEmpty(event_detail?.venue_info?.address) &&
                detailsInfo('Venue Address', event_detail?.venue_info?.address)}
            </View>
          )}
          {/* <View style={{paddingVertical: wp(4)}}>
            <Text style={{fontWeight: 'bold', fontSize: wp(3.5)}}>
              Ticket Prices
            </Text>
            {event_detail?.ticket_info.map(v =>
              detailsInfo(
                isEmpty(v.kind_info?.title) ? 'FREE' : v.kind_info?.title,
                `$${v.price}`,
              ),
            )}
          </View> */}

          {!isEmpty(store?.event?.response?.event_detail?.artist_info) && (
            <>
              <Text style={styles.styleTxt5}>A R T I S T (S)</Text>
              <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}>
                {typeof store?.event?.response?.event_detail?.artist_info ==
                  'object' &&
                  store?.event?.response?.event_detail?.artist_info.map(
                    (item, index) => (
                      <View key={index} style={styles.containerB}>
                        <Image
                          source={{uri: item.image_url}}
                          style={styles.styleImgB}
                        />
                        <Text style={styles.styleTxtB}>{item.name}</Text>
                      </View>
                    ),
                  )}
              </ScrollView>
            </>
          )}
        </View>
        {canBuy && (
          <CustomButton
            onPress={() => {
              if (!isEmpty(store.profile.response)) {
                navigation.navigate('ConfirmBook', {selectTicketNumber});
              } else {
                CustomAlert('Please Log In', 'success');
                navigation.navigate('Login');
              }
            }}
            isRectangle
            text={
              'Buy Now ($' +
              event_detail?.ticket_info?.price * selectTicketNumber?.value +
              ')'
            }
            styleOverride={styles.styleB}
          />
        )}

        <View style={styles.marginH}>
          {/* {isEmpty(selectedTickets) ? ( */}
          {/* <TouchableOpacity
            onPress={() => {
              setSelectField([]);
              setAddField(true);
            }}
            style={styles.btnN}>
            <Image
              resizeMode="contain"
              source={allImage.add}
              style={styles.btnIcon}
            />
            <Text style={styles.btnTxt}>Select ticket price and type</Text>
          </TouchableOpacity> */}
          {/* ) : ( */}
          <>
            {selectedTickets.map(v => {
              return (
                <View>
                  <View style={styles.styleN}>
                    <View style={styles.styleN1}>
                      <Text style={styles.txtN}>
                        {isEmpty(v?.kind_info?.title)
                          ? 'FREE'
                          : v?.kind_info?.title}
                        {' Tickets ($' + v?.price + ')'}
                      </Text>
                    </View>

                    <View style={styles.styleN2}>
                      <TouchableOpacity
                        onPress={() => {
                          if (v.no_of_tickets > 0) {
                            setSelectedTickets(
                              selectedTickets.map(k => {
                                if (k.id == v.id) {
                                  k.no_of_tickets = !isNumber(k.no_of_tickets)
                                    ? 1
                                    : parseInt(k.no_of_tickets) - 1;
                                }
                                return k;
                              }),
                            );
                          }
                        }}>
                        <Text style={styles.txtN2}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.txtN3}>{v?.no_of_tickets}</Text>
                      <TouchableOpacity
                        onPress={() => {
                          setSelectedTickets(
                            selectedTickets.map(k => {
                              if (k.id == v.id) {
                                k.no_of_tickets = !isNumber(k.no_of_tickets)
                                  ? 1
                                  : parseInt(k.no_of_tickets) + 1;
                              }
                              return k;
                            }),
                          );
                        }}>
                        <Text style={styles.txtN4}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}
          </>
          {/* )} */}
        </View>
      </ScrollView>

      {selectedTickets.reduce((prev, v) => {
        return prev + v?.no_of_tickets;
      }, 0) > 0 && (
        <View style={{paddingBottom: wp(4)}}>
          {store?.event?.response?.event_detail?.service_fee > 0 ? (
            <Text
              style={{
                fontSize: wp(3),
                color: allColor.darkGrey,
                paddingHorizontal: wp(4),
                paddingVertical: wp(2),
                textAlign: 'center',
              }}>
              ${' '}
              {(store?.event?.response?.event_detail?.service_fee / 100) *
                selectedTickets.reduce((sum, v) => {
                  console.log(v, 'alskdjflaskdjf');
                  return sum + v?.no_of_tickets * v?.price;
                }, 0)}{' '}
              service fee will be charged during checkout.
            </Text>
          ) : (
            <Text
              style={{
                fontSize: wp(3),
                color: allColor.darkGrey,
                paddingHorizontal: wp(4),
                paddingVertical: wp(2),
              }}>
              No Service fee Charged
            </Text>
          )}

          <CustomButton
            onPress={() => {
              if (!isEmpty(store.profile.response)) {
                navigation.navigate('BuyTicket', {
                  event_id: store?.event?.response?.event_detail?.id,
                  coupon_code: null,
                  ticket_detail: selectedTickets
                    .filter(v => v?.no_of_tickets > 0)
                    .map(v => {
                      return {
                        ticket_id: v.id,
                        total_ticket: v.no_of_tickets,
                      };
                    }),
                });
              } else {
                navigation.navigate('Login');
                CustomAlert('Please Log In', 'success');
              }
            }}
            isRectangle
            text="Book Tickets"
            // styleOverride={styles.styleB}
          />
        </View>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={addField}
        onRequestClose={() => {
          if (isEmpty(selectField)) {
          } else {
            scroll;
            setSelectedTickets(
              [...selectedTickets, ...selectField].filter(
                (value, index, self) => {
                  return self.indexOf(value) === index;
                },
              ),
            );
          }
          setAddField(false);
        }}>
        <TouchableOpacity
          onPress={() => {
            if (isEmpty(selectField)) {
            } else {
              setSelectedTickets(
                [...selectedTickets, ...selectField].filter(
                  (value, index, self) => {
                    return self.indexOf(value) === index;
                  },
                ),
              );
              setTimeout(() => {
                scrollViewRef.current.scrollToEnd();
              }, 1000);
            }
            setAddField(false);
          }}
          style={styles.modalN}>
          <View style={styles.modalN1}>
            <Text style={{fontFamily: allFont.fontSfUiBold, fontSize: wp(4.5)}}>
              Select Tickets
            </Text>

            {event_detail?.ticket_info.map((item, index) => (
              <TicketSelectable item={item} index={index}></TicketSelectable>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={showTicketModal}
        onRequestClose={() => {
          setShowTicketModal(false);
        }}>
        <View style={styles.styleModal}>
          <View style={styles.styleModalT}>
            <TouchableOpacity
              onPress={() => setShowTicketModal(false)}
              style={styles.styleModalT1}>
              <Image
                resizeMode="contain"
                source={allImage.close}
                style={styles.styleModalImgT}
              />
            </TouchableOpacity>
            <Text style={styles.styleModalTxtT}>
              Please select number of tickets you want to book for.
            </Text>
            <View style={styles.styleModalT2}>
              {Array.from(
                Array(
                  event_detail?.ticket_info.remaining > 5
                    ? 5
                    : event_detail?.ticket_info.remaining,
                ).keys(),
              ).map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setSelectTicketNumber({index, value: item + 1});
                  }}
                  style={{
                    ...styles.styleModalT3,
                    backgroundColor:
                      selectTicketNumber.index === index
                        ? allColor.theme
                        : 'white',
                  }}>
                  <Text
                    style={{
                      ...styles.styleModalTxtT1,
                      color:
                        selectTicketNumber.index === index ? 'white' : 'black',
                    }}>
                    {item + 1}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {event_detail?.ticket_info.remaining > 5 && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: wp(8),
                }}>
                <TouchableOpacity
                  onPress={() => {
                    if (selectTicketNumber.value < 2) {
                      setSelectTicketNumber({
                        index: 0,
                        value: 1,
                      });
                    } else {
                      setSelectTicketNumber({
                        index: selectTicketNumber.index - 1,
                        value: selectTicketNumber.value - 1,
                      });
                    }
                  }}
                  style={{
                    ...styles.styleModalT3,
                    backgroundColor: allColor.theme,
                  }}>
                  <Text
                    style={{
                      ...styles.styleModalTxtT1,
                      color: 'white',
                    }}>
                    -
                  </Text>
                </TouchableOpacity>
                <View
                  style={{
                    ...styles.styleModalT3,
                    backgroundColor: 'white',
                  }}>
                  <Text
                    style={{
                      ...styles.styleModalTxtT1,
                      color: 'black',
                    }}>
                    {selectTicketNumber.value}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    if (
                      selectTicketNumber.value >
                      event_detail?.ticket_info.remaining - 1
                    ) {
                      setSelectTicketNumber({
                        index: event_detail?.ticket_info.remaining - 1,
                        value: event_detail?.ticket_info.remaining,
                      });
                    } else {
                      setSelectTicketNumber({
                        index: selectTicketNumber.index + 1,
                        value: selectTicketNumber.value + 1,
                      });
                    }
                  }}
                  style={{
                    ...styles.styleModalT3,
                    backgroundColor: allColor.theme,
                  }}>
                  <Text
                    style={{
                      ...styles.styleModalTxtT1,
                      color: 'white',
                    }}>
                    +
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            <CustomButton
              onPress={() => setShowTicketModal(false)}
              isRectangle
              text="Done"
              styleOverride={styles.styleModalT4}
            />
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={requiredTicketModal}
        onRequestClose={() => {
          setRequiredTicketModal(false);
        }}>
        <View style={styles.styleModal}>
          <View style={styles.styleModalT}>
            <TouchableOpacity
              onPress={() => setRequiredTicketModal(false)}
              style={styles.styleModalT1}>
              <Image
                resizeMode="contain"
                source={allImage.close}
                style={styles.styleModalImgT}
              />
            </TouchableOpacity>
            <Text style={styles.styleModalTxtT}>
              Please type required number of ticket you want to buy?
            </Text>
            <TextInput
              value={selectTicketNumber.value}
              onChangeText={val =>
                setSelectTicketNumber({index: null, value: val})
              }
              keyboardType="number-pad"
              placeholderTextColor={allColor.textGrey}
              placeholder="No. of tickets"
              style={styles.styleModalTxtInputQ}
            />
            <CustomButton
              onPress={() => setRequiredTicketModal(false)}
              isRectangle
              text="Done"
              styleOverride={styles.styleModalT4}
            />
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={showDateModal}
        onRequestClose={() => {
          setShowDateModal(false);
        }}>
        <View style={styles.styleModal}>
          <View style={styles.styleModalT}>
            <TouchableOpacity
              onPress={() => setShowDateModal(false)}
              style={styles.styleModalT1}>
              <Image
                resizeMode="contain"
                source={allImage.close}
                style={styles.styleModalImgT}
              />
            </TouchableOpacity>
            <Text style={styles.styleModalTxtT}>
              Please select the date you want to book for.
            </Text>
            <View style={styles.styleModalT2}>
              {showDates.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setSelectDate({index, value: item});
                  }}
                  style={{
                    ...styles.styleModalQ,
                    backgroundColor:
                      selectDate.index === index ? allColor.theme : 'white',
                  }}>
                  <Text
                    style={{
                      ...styles.styleModalTxtT1,
                      color: selectDate.index === index ? 'white' : 'black',
                    }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <CustomButton
              onPress={() => setShowDateModal(false)}
              isRectangle
              text="Done"
              styleOverride={styles.styleModalT4}
            />
          </View>
        </View>
      </Modal>
      <Modal
        animationType="fade"
        transparent={true}
        visible={showTimeModal}
        onRequestClose={() => {
          setShowTimeModal(false);
        }}>
        <View style={styles.styleModal}>
          <View style={styles.styleModalT}>
            <TouchableOpacity
              onPress={() => setShowTimeModal(false)}
              style={styles.styleModalT1}>
              <Image
                resizeMode="contain"
                source={allImage.close}
                style={styles.styleModalImgT}
              />
            </TouchableOpacity>
            <Text style={styles.styleModalTxtT}>
              Please select time you want to book for.
            </Text>
            <View style={styles.styleModalT2}>
              {showTimes.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setSelectTime({index, value: item});
                  }}
                  style={{
                    ...styles.styleModalQ,
                    backgroundColor:
                      selectTime.index === index ? allColor.theme : 'white',
                  }}>
                  <Text
                    style={{
                      ...styles.styleModalTxtT1,
                      color: selectTime.index === index ? 'white' : 'black',
                    }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <CustomButton
              onPress={() => setShowTimeModal(false)}
              isRectangle
              text="Done"
              styleOverride={styles.styleModalT4}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HomeDetails;

const styles = StyleSheet.create({
  containerB: {alignItems: 'center', width: wp(35), marginTop: hp(2)},
  styleImgB: {height: wp(18), width: wp(18), borderRadius: wp(18)},
  styleTxtB: {fontFamily: allFont.fontSfUiBold, marginTop: hp(1)},
  styleTxt5: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(3.8),
    marginTop: hp(2),
    textAlign: 'center',
  },
  container: {...globalStyle.globalBackground},
  styleImg: {
    height: hp(28),
    width: wp(92),
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    marginTop: hp(3),
    fontSize: wp(4.5),
  },
  container1: {marginHorizontal: wp(4), marginTop: hp(2)},
  styleTxt2: {
    fontFamily: allFont.fontSfUiMedium,
    marginTop: hp(2),
    fontSize: wp(3.6),
  },
  styleTxt3: {
    color: allColor.blue,
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.8),
  },
  styleF: {...globalStyle.itemInRow, marginTop: hp(1.5)},
  styleF1: {width: wp(28)},
  styleTxtF: {fontFamily: allFont.fontSfUiMedium, fontSize: wp(3.6)},
  styleF2: {flex: 1, alignItems: 'flex-end', width: wp(62)},
  styleTxtF1: {
    fontFamily: allFont.fontSfUiMedium,
    textAlign: 'right',
    fontSize: wp(3.6),
  },
  styleF3: {
    borderRadius: wp(2),
  },
  styleB: {marginTop: hp(4), marginBottom: hp(3)},

  styleModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    ...globalStyle.itemInCenter,
  },
  styleModalT: {
    backgroundColor: 'white',
    minHeight: hp(25),
    width: wp(82),
    marginHorizontal: wp(4),
    paddingHorizontal: wp(4),
    borderRadius: wp(2),
    ...globalStyle.shadow,
  },
  styleModalT1: {
    alignItems: 'flex-end',
    marginTop: hp(2),
  },
  styleModalImgT: {height: wp(5), width: wp(5)},
  styleModalTxtT: {
    marginTop: hp(3),
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.5),
  },
  styleModalT2: {flexDirection: 'row', marginTop: hp(2), alignSelf: 'center'},
  styleModalT3: {
    height: wp(9),
    width: wp(9),
    borderWidth: 1.5,
    borderRadius: wp(1),
    marginLeft: wp(3),
    borderColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  styleModalTxtT1: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.4),
    color: 'red',
  },
  styleModalT4: {
    width: wp(35),
    height: hp(5.4),
    alignSelf: 'center',
    marginTop: hp(3),
    marginBottom: hp(3),
  },

  styleModalQ: {
    paddingHorizontal: wp(2),
    paddingVertical: wp(2),
    borderWidth: 1,
    marginLeft: wp(3),
    borderRadius: wp(1),
    borderColor: allColor.theme,
  },
  styleModalTxtInputQ: {
    width: wp(42),
    height: hp(5.2),
    borderWidth: 1,
    borderRadius: wp(1),
    marginTop: hp(2),
    alignSelf: 'center',
    paddingHorizontal: wp(5),
    fontFamily: allFont.fontSfUiMedium,
    textAlignVertical: 'center',
    borderColor: allColor.theme,
    color: 'black',
  },

  marginH: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    marginTop: hp(2),
  },
  styleTxt: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(4.5),
    color: 'black',
  },
  styleN: {
    paddingVertical: hp(2.5),
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
  },
  styleN1: {width: wp(40)},
  txtN: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(4.3),
    color: 'black',
  },
  txtN1: {
    fontFamily: allFont.fontSfUiRegular,
    color: '#6B788E',
  },
  styleN2: {
    height: hp(6),
    width: wp(30),
    borderWidth: 1,
    borderColor: allColor.borderColor,
    borderRadius: wp(6),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
  },
  txtN2: {
    fontFamily: allFont.fontSfUiRegular,
    fontSize: wp(10),
    color: allColor.theme,
    marginTop: hp(-1),
  },
  txtN3: {fontFamily: allFont.fontSfUiBold, fontSize: wp(5)},
  txtN4: {
    fontFamily: allFont.fontSfUiRegular,
    fontSize: wp(6.5),
    color: allColor.theme,
    marginTop: hp(-1),
  },
  btnN: {
    height: hp(6),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(3),
    ...globalStyle.itemInCenter,
    flexDirection: 'row',
    marginTop: hp(2),
  },
  btnIcon: {height: wp(4), width: wp(4)},
  btnTxt: {
    fontFamily: allFont.fontSfUiRegular,
    fontSize: wp(3.4),
    marginLeft: wp(2),
    fontWeight: 'bold',
  },
  modalN: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalN1: {
    backgroundColor: 'white',
    minHeight: hp(25),
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    paddingHorizontal: wp(4),
    paddingVertical: hp(3),
  },
  modalN2: {
    ...globalStyle.spaceRowItem,
    paddingVertical: hp(2.5),
  },
  modalN3: {
    height: wp(5.5),
    width: wp(5.5),
    borderRadius: wp(5.5),
    borderWidth: 1,
    borderColor: allColor.borderColor,
    ...globalStyle.itemInCenter,
    marginRight: wp(3),
  },
  modalN4: {
    height: wp(2),
    width: wp(2),
    borderRadius: wp(3),
    backgroundColor: 'white',
  },
  modalTxtN: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(3.8),
  },
  modalTxtN1: {fontFamily: allFont.fontSfUiRegular},
  modalTxtN2: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(4.5),
  },
});
