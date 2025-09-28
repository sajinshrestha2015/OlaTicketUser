import {isEmpty} from 'lodash';
import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '../../constants';

const HomeCard = ({
  item = {image_url: allImage.imgMusic, title: "New Year's Eve"},
  onPress,
  ...props
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container} {...props}>
      <Image
        style={styles.styleImg}
        source={
          isEmpty(item?.image_url) ? item.image_url : {uri: item.image_url}
        }
      />
      <Text style={styles.styleTxt}>{item.title}</Text>
    </TouchableOpacity>
  );
};

export default HomeCard;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginLeft: wp(4),
    marginTop: hp(1.5),
  },
  styleImg: {height: hp(18), width: '100%'},
  styleTxt: {
    flex: 1,
    fontFamily: allFont.fontSfUiSemiBold,
    marginTop: hp(1),
    fontSize: wp(3.8),
  },
});
