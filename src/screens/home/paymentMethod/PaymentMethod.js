import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Image, StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';

const PaymentMethod = ({navigation}) => {
  const [selectMethod, setSelectMethod] = useState();
  const [recommendMethod, setRecommendMethod] = useState();
  return (
    <View style={styles.styleBg}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack(null)}>
          <Image
            resizeMode="contain"
            source={allImage.backArrow}
            style={globalStyle.styleImg5}
          />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>Payment Method</Text>
        <Text style={styles.headerTxt1}>Choose your payment option</Text>
      </View>

      <Text style={styles.styleTxt}>Recommended method(s)</Text>

      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => setRecommendMethod(true)}
          style={styles.container1}>
          <View style={globalStyle.itemInRow}>
            <Image source={allImage.google} style={globalStyle.styleImg5} />
            <Text style={styles.styleTxt1}>Google Pay</Text>
          </View>

          <View
            style={{
              ...styles.styleO,
              backgroundColor: recommendMethod ? allColor.theme : 'white',
            }}>
            <View style={styles.styleO1} />
          </View>
        </TouchableOpacity>
      </View>
      <Text style={styles.styleTxt}>Payment method(s)</Text>

      <View style={styles.container}>
        {['0', '1', '2'].map((item, index) => (
          <TouchableOpacity
            onPress={() => setSelectMethod(index)}
            key={index}
            style={styles.container1}>
            <View style={globalStyle.itemInRow}>
              <Image source={allImage.google} style={globalStyle.styleImg5} />
              <Text style={styles.styleTxt1}>Google Pay</Text>
            </View>

            <View
              style={{
                ...styles.styleO,
                backgroundColor:
                  selectMethod === index ? allColor.theme : 'white',
              }}>
              <View style={styles.styleO1} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={globalStyle.itemInBottom}>
        <CustomButton onPress={() => {}} isRectangle text="Continue" />
      </View>
    </View>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({
  styleBg: {flex: 1, backgroundColor: '#F7F9FC'},
  header: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    paddingHorizontal: wp(4),
    paddingTop: hp(3),
    paddingBottom: hp(1.5),
    backgroundColor: 'white',
  },
  headerTxt: {
    fontFamily: allFont.fontSfUiBold,
    color: allColor.blue,
    fontSize: wp(4.8),
    marginTop: hp(2),
  },
  headerTxt1: {fontFamily: allFont.fontSfUiRegular, color: '#B3B9C4'},
  styleTxt: {
    marginTop: hp(2),
    marginLeft: wp(4),
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(3.8),
  },
  container: {
    marginTop: hp(2),
    backgroundColor: 'white',
  },
  container1: {
    borderBottomWidth: 0.8,
    borderColor: allColor.borderColor,
    ...globalStyle.spaceRowItem,
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiRegular,
    marginLeft: wp(3),
    fontSize: wp(3.4),
  },
  styleO: {
    height: wp(5.5),
    width: wp(5.5),
    borderRadius: wp(5.5),
    borderWidth: 1,
    borderColor: allColor.borderColor,
    ...globalStyle.itemInCenter,
  },
  styleO1: {
    height: wp(2),
    width: wp(2),
    borderRadius: wp(3),
    backgroundColor: 'white',
  },
});
