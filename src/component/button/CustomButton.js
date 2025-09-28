import React from 'react';
import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle} from '../../constants';

const CustomButton = ({
  text,
  styleOverride,
  textOverride,
  isRectangle,
  children,
  isLoading,
  onPress,
}) => {
  const rectangleStyle = isRectangle
    ? {
        height: hp(7),
        borderRadius: wp(7),
        backgroundColor: allColor.theme,
        ...globalStyle.itemInCenter,
        width: wp(92),
        marginHorizontal: wp(4),
      }
    : {};

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={{
        ...rectangleStyle,
        ...styleOverride,
      }}>
      {text ? (
        <View>
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              style={{
                color: 'white',
                fontFamily: allFont.fontSfUiMedium,
                fontSize: wp(3.8),
                ...textOverride,
              }}>
              {text}
            </Text>
          )}
        </View>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
