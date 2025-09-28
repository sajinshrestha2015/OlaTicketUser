import {createStore, applyMiddleware, compose} from 'redux';
import {persistStore, persistReducer} from 'redux-persist';
import storage from '@react-native-async-storage/async-storage';
import rootReducer from './index';
import logger from 'redux-logger';
import {createEpicMiddleware} from 'redux-observable';
import {rootEpic} from './Epics';
import createTransform from 'redux-persist/es/createTransform';
import Flatted from 'flatted';
export const transformCircular = createTransform(
  (inboundState, key) => Flatted.stringify(inboundState),
  (outboundState, key) => Flatted.parse(outboundState),
);

const epicMiddleware = createEpicMiddleware();
const persistConfig = {
  key: 'root',
  storage,
  blacklist: [],
  transforms: [transformCircular],
};
const persistedReducer = persistReducer(persistConfig, rootReducer);
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const middleware = [];
const enhancers = [];

// if (__DEV__) {
//   const createDebugger = require('redux-flipper').default;
//   middleware.push(createDebugger());
// }
middleware.push(epicMiddleware);
middleware.push(logger);
enhancers.push(applyMiddleware(...middleware));

const store = createStore(persistedReducer, composeEnhancers(...enhancers));
const persistor = persistStore(store);
epicMiddleware.run(rootEpic);
export {store, persistor};
