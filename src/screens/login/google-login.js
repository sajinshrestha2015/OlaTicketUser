import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId:
    '368723521694-u6df61d274d9rf6268j1pg3ka6fo2clu.apps.googleusercontent.com',
  offlineAccess: true, //serverAuthCode
});
export const signIn = async (
  cb = data => console.log(data),
  errorCb = error => console.log(error),
) => {
  try {
    signOut();
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const token = await GoogleSignin.getTokens();
    console.log(userInfo, 'userInfo');
    cb(userInfo);
  } catch (error) {
    console.log(error);
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      errorCb('SIGN IN CANCELLED');
    } else if (error.code === statusCodes.IN_PROGRESS) {
      errorCb('IN PROGRESS');
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      errorCb('PLAY SERVICES NOT AVAILABLE');
    } else {
      errorCb('Error - ' + error.code + '. Please try again later.');
    }
  }
};

export const signOut = async () => {
  try {
    await GoogleSignin.revokeAccess();
    await GoogleSignin.signOut();
    // this.setState({ user: null }); // Remember to remove the user from your app's state as well
  } catch (error) {
    console.error(error);
  }
};
