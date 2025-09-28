import React, {useRef} from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont} from '../../constants';

const OtpCodeInput = ({inputRef, onChangeText, onSubmitEditing, keyPress}) => {
  return (
    <View style={style.container}>
      <TextInput
        onKeyPress={keyPress}
        onSubmitEditing={onSubmitEditing}
        selectTextOnFocus
        returnKeyType="done"
        returnKeyLabel="Done"
        ref={inputRef}
        keyboardType="decimal-pad"
        maxLength={1}
        style={style.txtInputStyle}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default OtpCodeInput;
const style = StyleSheet.create({
  container: {
    marginTop: hp(3),
    borderWidth: wp(0.3),
    borderRadius: wp(2),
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
