import moment from 'moment';
import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '../../constants';

const SupportCard = ({
  item = {
    id: 6,
    title: 'Zu vii boo',
    msg: 'Cu vp boo no',
    status: 'processing',
    added_by: 32,
  },
  uploaderTime,
  time,
  inprogress,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View>
        <Text style={styles.styleTxt}>{item.title}</Text>
        {item.status ? (
          <Text style={styles.styleTxt1}>
            {moment(item.created_at).utc().local().fromNow()}
          </Text>
        ) : (
          <View />
        )}
      </View>

      <View>
        {item.status ? (
          <View
            style={[
              styles.container1,
              item.status == 'processing'
                ? {backgroundColor: allColor.theme}
                : {backgroundColor: allColor.green},
            ]}>
            <Text style={styles.styleTxt2}>{item.status}</Text>
          </View>
        ) : (
          <Text style={styles.styleTxt1}>
            {moment(item.created_at).utc().local().fromNow()}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default SupportCard;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderColor: allColor.fontGrey,
    ...globalStyle.spaceRowItem,
    backgroundColor: allColor.backgroundColor,
  },
  styleTxt: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.5),
    marginTop: hp(1),
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiRegular,
    color: allColor.textGrey,
    fontSize: wp(3.4),
    marginTop: hp(1),
  },
  container1: {
    height: hp(5),
    width: wp(23),
    backgroundColor: allColor.grey,
    ...globalStyle.itemInCenter,
  },
  styleTxt2: {
    color: 'white',
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3),
  },
});
