import React, {useState} from 'react';
import {StyleSheet, Text, View, Image, TextInput} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle} from '../../constants';
import CustomButton from '../button/CustomButton';

const EditProfileComponent = ({
  title,
  value,
  keyboardType,
  onChangeText,
  isEditable,
  placeholder,
  onDelete,
}) => {
  console.log(value);
  return (
    <View style={styles.container}>
      <View style={styles.container1}>
        <Text style={styles.styleTxt}>{title}</Text>
        <TextInput
          value={value}
          onChangeText={val => onChangeText(val)}
          keyboardType={keyboardType}
          editable={isEditable}
          placeholder={placeholder}
          placeholderTextColor="grey"
          style={styles.styleTxtInput}
        />
      </View>
      {isEditable && (
        <CustomButton onPress={onDelete} styleOverride={styles.container2}>
          <Image
            resizeMode="contain"
            source={allImage.close}
            style={styles.styleImg}
          />
        </CustomButton>
      )}
    </View>
  );
};

export default EditProfileComponent;

const styles = StyleSheet.create({
  container: {
    height: hp(8.5),
    width: wp(76),
    borderWidth: 1,
    borderRadius: wp(2),
    paddingHorizontal: wp(3),
    paddingVertical: wp(2),
    marginTop: hp(3),
    overflow: 'hidden',
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderColor: allColor.theme,
  },
  container1: {width: wp(60)},
  styleTxt: {fontFamily: allFont.fontSfUiMedium},
  styleTxtInput: {
    height: hp(6),
    marginTop: hp(-1),
    marginLeft: wp(-1),
    fontFamily: allFont.fontSfUiMedium,
    color: 'black',
    width: wp(60),
    //  borderWidth: 1,
  },
  container2: {
    height: wp(5.5),
    width: wp(5.5),
    borderRadius: wp(5),
    backgroundColor: 'black',
    ...globalStyle.itemInCenter,
    marginTop: hp(2),
  },
  styleImg: {height: wp(3), width: wp(3), tintColor: 'white'},
});
