import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  Keyboard,
} from 'react-native';
import {allFont, allImage, globalStyle, allColor} from '../../../constants';
import CustomButton from '../../../component/button/CustomButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import InputComponent from '../../../component/input/InputComponent';
import MenuPopup from '../../../component/input/MenuPopup';

const PaymentForm = ({navigation}) => {
  const [selectCountry, setSelectCountry] = useState('Select');
  const [openModal, setOpenModal] = useState(false);
  const [btnVisible, setBtnVisible] = useState(true);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setBtnVisible(false); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setBtnVisible(true); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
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
        <Text style={styles.headerTxt}>Stripe Payment</Text>
        <Text style={styles.headerTxt1}>Please fill out the form below</Text>
      </View>

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(10),
        }}>
        <View style={styles.margin}>
          <InputComponent
            type="email-address"
            title="Email Address"
            placeholder="Enter your email address"
          />
          <InputComponent
            title="Card Information"
            placeholder="Enter your card number"
          />

          <View style={globalStyle.spaceRowItem}>
            <InputComponent
              title="Exp Date"
              placeholder="MM / YY"
              inputStyle={styles.styleInput}
            />
            <InputComponent
              title="CVV"
              placeholder="CVV"
              inputStyle={styles.styleInput}
            />
          </View>
          <InputComponent
            title="Name on the card"
            placeholder="Enter the name on the card"
          />
          <MenuPopup
            isRequired={true}
            title="Country or Region"
            data={['Australia', 'Nepal']}
            selectedValue={selectCountry}
            onSelect={item => setSelectCountry(item)}
          />
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            onPress={() => {
              setOpenModal(true);
              setTimeout(() => {
                setOpenModal(false);
                navigation.navigate('TicketDetails');
              }, 1000);
            }}
            isRectangle
            text="Pay"
          />
        </View>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => {
          setOpenModal(false);
        }}>
        <View style={styles.styleModal}>
          <View style={styles.styleModal1}>
            <Image
              resizeMode="contain"
              source={allImage.pop}
              style={styles.modalIcon}
            />
            <Text style={styles.modalTxt}>Congratulations!</Text>
            <Text style={styles.modalTxt1}>The Payment was successful.</Text>
            <Text style={styles.modalTxt2}>
              You will be redirected to the details page {'\n'}in a few seconds.
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PaymentForm;

const styles = StyleSheet.create({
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
  styleBg: {flex: 1, backgroundColor: '#F7F9FC'},
  margin: {marginHorizontal: wp(4)},
  styleInput: {width: wp(44)},
  styleModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    ...globalStyle.itemInCenter,
  },
  styleModal1: {
    backgroundColor: 'white',
    paddingVertical: hp(4),
    minHeight: hp(40),
    width: wp(92),
    marginHorizontal: wp(4),
    borderRadius: wp(4),
    ...globalStyle.shadow,
    alignItems: 'center',
  },
  modalIcon: {height: wp(25), width: wp(25)},
  modalTxt: {
    fontFamily: allFont.fontSfUiBold,
    fontSize: wp(6),
    marginTop: hp(3),
  },
  modalTxt1: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(4),
    marginTop: hp(1),
  },
  modalTxt2: {
    fontFamily: allFont.fontSfUiSemiBold,
    fontSize: wp(3.5),
    marginTop: hp(1),
    textAlign: 'center',
  },
});
