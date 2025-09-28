// import 'core-js/stable/atob';
import {appleAuth} from '@invertase/react-native-apple-authentication';
import {jwtDecode} from 'jwt-decode';
import {decode} from 'base-64';
global.atob = decode;
export const appleSignIn = async (cb = () => {}) => {
  // performs login request
  const appleAuthRequestResponse = await appleAuth.performRequest({
    requestedOperation: appleAuth.Operation.LOGIN,
    requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
  });

  // get current authentication state for user
  // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.
  const credentialState = await appleAuth.getCredentialStateForUser(
    appleAuthRequestResponse.user,
  );

  // use credentialState response to ensure the user is authenticated
  if (credentialState === appleAuth.State.AUTHORIZED) {
    console.log('user', appleAuthRequestResponse);
    const {email} = jwtDecode(appleAuthRequestResponse.identityToken);
    const userInfo = {
      user: {
        id: appleAuthRequestResponse.user,
        givenName: appleAuthRequestResponse.fullName.givenName,
        familyName: appleAuthRequestResponse.fullName.familyName,
        email: appleAuthRequestResponse.email || email,
      },
    };
    cb(userInfo);
  }
};
