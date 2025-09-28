import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont} from '../constants';

export default {
  globalBackground: {flex: 1, backgroundColor: '#F5F5F5'},
  itemInCenter: {alignItems: 'center', justifyContent: 'center'},
  itemInRow: {alignItems: 'center', flexDirection: 'row'},
  itemInBottom: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: hp(3),
  },

  spaceRowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  styleImg5: {
    height: wp(5),
    width: wp(5),
  },
  styleMainModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  styleModal: {
    backgroundColor: 'white',
    minHeight: hp(50),
    //  height: hp(50),
    width: wp(100),
    borderTopRightRadius: wp(5),
    borderTopLeftRadius: wp(5),
  },
  txtInputStyle: {
    height: hp(7),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: '#D1CFD1',
    paddingHorizontal: wp(4),
    color: 'black',
    backgroundColor: '#F5F5F5',
  },

  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  shadow2: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
  },
  shadow1: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
  shadow5: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.43,
    shadowRadius: 9.51,

    elevation: 15,
  },
  shadow0: {
    shadowColor: 'white',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0,
    shadowRadius: 0,

    elevation: 0,
  },
};
