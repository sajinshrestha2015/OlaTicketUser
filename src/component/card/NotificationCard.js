import {isEmpty, truncate} from 'lodash';
import moment from 'moment';
import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '../../constants';
import {removeTags} from '../../functions/HelperFunction';

const NotificationCard = ({
  item = {
    created_at: '2022-07-08T15:02:13.000000Z',
    event: 'yes',
    event_id: null,
    event_info: null,
    fcm_token: 'consultancywithphone',
    id: 18,
    isview: 'no',
    mass: 'yes',
    mass_id: 2,
    title: 'ASDASDSAD',
    description: 'adsfasdf',
    mass_info: {
      created_at: '2022-07-08T15:02:13.000000Z',
      description: 'for both manager and user',
      id: 2,
      subject: null,
      title: 'mass',
      type: 'both',
      updated_at: '2022-07-08T15:02:13.000000Z',
    },
    status: 'yes',
    updated_at: '2022-07-08T15:02:13.000000Z',
    user_id: null,
  },
  personImg = allImage.personImg,
  notificationMsg = 'Your booking is made successfully.',
  uploadedTime = '1hr ago',
  onPress,
}) => {
  return (
    <>
      <TouchableOpacity onPress={onPress} style={styles.container}>
        <Image source={allImage.bell2} style={styles.styleImg} />
        <View style={styles.container1}>
          <Text style={styles.styleTxt}>{item.title}</Text>
          <View>
            <Text style={styles.styleTxt1}>
              {' '}
              {truncate(removeTags(item.description), {length: 24})}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default NotificationCard;

const styles = StyleSheet.create({
  container: {
    width: wp(100),
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    ...globalStyle.spaceRowItem,
    borderBottomWidth: 1,
    borderColor: allColor.borderColor,
  },
  styleImg: {
    alignSelf: 'center',
    height: wp(10),
    width: wp(10),
    borderRadius: wp(17),
    tintColor: allColor.theme,
  },
  container1: {width: wp(70)},
  styleTxt: {fontFamily: allFont.fontSfUiMedium, fontSize: wp(3.7)},
  styleTxt1: {
    fontFamily: allFont.fontSfUiRegular,
    color: allColor.fontGrey,
    marginTop: hp(0.5),
  },
});
