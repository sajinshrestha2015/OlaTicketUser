import {ofType, combineEpics, createEpicMiddleware} from 'redux-observable';
import {AllEpic, LoggedInEpic} from './AllEpic';
export const rootEpic = combineEpics(AllEpic, LoggedInEpic);
