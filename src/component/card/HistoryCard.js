import {truncate} from 'lodash';
import moment from 'moment';
import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '../../constants';
import {removeTags} from '../../functions/HelperFunction';

const HistoryCard = ({
  item = {
    amount: '912',
    booking_id: 5,
    booking_info: {
      id: 5,
      total_ticket: 2,
      price: 912,
      discounted: null,
      payed_amt: null,
    },
    created_at: '2022-06-27T13:00:16.000000Z',
    id: 4,
    payment_method: 'card',
    receipt_url: 'https://facebook.com',
    transaction_id: 'AKNSJKDNSDASD',
    updated_at: '2022-06-27T13:00:16.000000Z',
    user_id: 32,
    user_info: {
      id: 32,
      name: 'Rahul',
      email: 'xalrawox179@runqx.com',
      email_verified_at: null,
      role: 'user',
    },
  },
  eventName = 'New Year’s Eve',
  uploadedTime = '   Yesterday',
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Image
        source={{uri: item?.booking_info?.event_info?.image_url}}
        style={{width: wp(20), height: '100%'}}
        resizeMode="cover"></Image>
      <View style={{paddingHorizontal: wp(2), flex: 1}}>
        <Text style={[styles.styleTxt, {fontSize: wp(5), fontWeight: 'bold'}]}>
          {truncate(item?.booking_info?.event_info?.title, {length: 20})}
        </Text>
        <Text style={styles.styleTxt}>
          {truncate(removeTags(item?.booking_info?.event_info?.detail), {
            length: 40,
          })}
        </Text>
      </View>
      <View style={{paddingRight: wp(4)}}>
        <Text style={[styles.styleTxt1]}>
          {moment(item?.booking_info?.event_info?.start)
            .utc()
            .local()
            .fromNow()}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default HistoryCard;

const styles = StyleSheet.create({
  container: {
    width: wp(92),
    height: hp(10),
    borderWidth: 1.4,
    borderColor: allColor.borderColor,
    borderRadius: wp(1),
    marginTop: hp(3),
    marginHorizontal: wp(4),
    ...globalStyle.spaceRowItem,
  },
  styleTxt: {fontFamily: allFont.fontSfUiMedium, fontSize: wp(3.7)},
  styleTxt1: {
    fontFamily: allFont.fontSfUiMedium,
    color: allColor.textGrey,
    fontSize: wp(3.7),
  },
});
