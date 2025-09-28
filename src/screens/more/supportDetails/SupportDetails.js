import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  FlatList,
  View,
  TouchableOpacity,
  Modal,
  ScrollView,
  TextInput,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import HeaderTop from '../../../component/header/HeaderTop';

const SupportDetails = ({navigation, route}) => {
  const item = route.params;
  return (
    <View style={styles.container}>
      <HeaderTop
        text="Detail"
        backArrow={allImage.back}
        onPress={() => navigation.goBack(null)}
      />

      <View style={styles.container1}>
        <Text style={styles.styleTxt}>{item.title}</Text>
        <Text style={styles.styleTxt1}>{item.msg}</Text>

        <View style={styles.container2}>
          <View style={styles.container3}>
            <Text style={styles.styleTxt2}>Status</Text>
            <View style={styles.container4}>
              <Text style={styles.styleTxt3}>{item.status}</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.styleB}>
        <CustomButton
          isRectangle
          text="Done"
          onPress={() => navigation.goBack(null)}
        />
      </View>
    </View>
  );
};

export default SupportDetails;

const styles = StyleSheet.create({
  container: {...globalStyle.globalBackground},
  container1: {marginHorizontal: wp(4), marginTop: hp(3)},
  styleTxt: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(4),
  },
  styleTxt1: {
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3.5),
    marginTop: hp(2),
  },
  container2: {
    marginTop: hp(7),
    alignItems: 'center',
  },
  styleTxt2: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(3.7),
  },
  container3: {...globalStyle.itemInRow},
  container4: {
    height: hp(5),
    width: wp(25),
    marginLeft: wp(7),
    borderRadius: wp(1),
    backgroundColor: allColor.theme,
    ...globalStyle.itemInCenter,
  },
  styleTxt3: {
    color: 'white',
    fontFamily: allFont.fontSfUiMedium,
    fontSize: wp(3),
  },
  styleB: {...globalStyle.itemInBottom},
});
