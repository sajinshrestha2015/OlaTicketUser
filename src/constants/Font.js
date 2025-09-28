import { Platform } from "react-native";

export default {
  fontQuickSandBold: Platform.OS == "android"? 'Quicksand-Bold': 'Quicksand-Bold',
  fontQuickSandLight: Platform.OS == "android"? 'Quicksand-Light': 'Quicksand-Light',
  fontQuickSandMedium: Platform.OS == "android"? 'Quicksand-Medium': 'Quicksand-Medium',
  fontQuickSandSemiBold: Platform.OS == "android"? 'Quicksand-SemiBold': 'Quicksand-SemiBold',
  fontQuickSandRegular: Platform.OS == "android"? 'Quicksand-Regular': 'Quicksand-Regular',
  fontSfUiBold: Platform.OS == "android"? 'sf-ui-display-bold-58646a511e3d9': 'SFUIDisplay-Bold',
  fontSfUiMedium: Platform.OS == "android"? 'sf-ui-display-medium-58646be638f96': 'SFUIDisplay-Medium',
  fontSfUiSemiBold: Platform.OS == "android"? 'sf-ui-display-semibold-58646eddcae92': 'SFUIDisplay-Semibold',
  fontSfUiRegular: Platform.OS == "android"? 'SFUIText-Regular': 'SF UI Display',
};
