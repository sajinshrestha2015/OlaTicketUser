import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '../../constants';

const HeaderTop = ({
  backArrow,
  text,
  onPress,
  rightImg,
  onPress1,
  styleOverride,
  textOverride,
  imgOverride,
  imgOverride1,
}) => {
  return (
    <View style={[style.container, {...styleOverride}]}>
      <TouchableOpacity testID="header-back-btn" onPress={onPress}>
        {backArrow ? (
          <Image
            resizeMode="contain"
            style={[style.styleImg, {...imgOverride}]}
            source={backArrow}
          />
        ) : (
          <View />
        )}
      </TouchableOpacity>
      {typeof text == 'number' ? (
        <Image
          source={text}
          style={{
            width: wp(45),
            height: wp(45 * 0.255),
            tintColor: 'white',
          }}></Image>
      ) : (
        <Text style={[style.styleTxt, {...textOverride}]}>{text}</Text>
      )}
      <TouchableOpacity testID="header-bell-btn" onPress={onPress1}>
        <Image
          source={rightImg}
          resizeMode="contain"
          style={[style.styleImg, {...imgOverride1}]}
        />
      </TouchableOpacity>
    </View>
  );
};

export default HeaderTop;
const style = StyleSheet.create({
  container: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    backgroundColor: allColor.theme,
    height: hp(10),
    borderBottomWidth: 1,
    borderColor: allColor.borderDarkColor,
  },
  styleImg: {height: wp(6), width: wp(6), tintColor: 'white'},
  styleTxt: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(5),
    textTransform: 'capitalize',
    color: 'white',
  },
});
