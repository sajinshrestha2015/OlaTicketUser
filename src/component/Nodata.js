import React, {useRef} from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont} from '../constants';

const NoData = ({text = 'No Data Available'}) => {
  return (
    <View style={style.container}>
      <Text style={{textAlign: 'center', fontSize: wp(8)}}>{text}</Text>
    </View>
  );
};

export default NoData;
const style = StyleSheet.create({
  container: {
    marginTop: hp(3),
    borderRadius: wp(2),
    paddingVertical: wp(10),
    overflow: 'hidden',
    borderColor: allColor.borderColor,
  },
  txtInputStyle: {
    height: wp(15),
    width: wp(15),
    fontSize: wp(5),
    textAlign: 'center',
    fontFamily: allFont.fontSfUiBold,
    backgroundColor: allColor.inputBgColor,
    opacity: 0.7,
    color: allColor.theme,
  },
});
