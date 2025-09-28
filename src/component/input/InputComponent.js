import {StyleSheet, Text, View, TextInput} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allFont, allColor, globalStyle} from '../../constants';

const InputComponent = ({
  title,
  type = 'default',
  isSecure = false,
  showTitle = true,
  isEditable,
  placeholderColor = allColor.neutral,
  placeholder,
  isRequired = true,
  txtStyle,
  inputStyle,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.fontSfUiMedium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...txtStyle,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <TextInput
        multiline={true}
        editable={isEditable}
        secureTextEntry={isSecure}
        keyboardType={type}
        placeholderTextColor={placeholderColor}
        placeholder={placeholder}
        style={{
          ...globalStyle.txtInputStyle,
          marginTop: hp(1),
          fontFamily: allFont.fontSfUiRegular,
          fontSize: wp(3.4),
          backgroundColor: '#F7F9FC',
          ...inputStyle,
        }}
        {...props}
      />
    </View>
  );
};

export default InputComponent;

const styles = StyleSheet.create({});
