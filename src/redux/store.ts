import { combineReducers, configureStore } from '@reduxjs/toolkit';
import appReducer from './app-slice';
import authPasswordResetReducer from './forget-email-slice';

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from './auth-slice';
import cmsReducer from './cms-slice';
import userDetails from './user-slice';
import sliderSlice from './slider-slice';

// ------------------------------------------------------------
export type RootState = ReturnType<typeof rootReducer>;

const persistConfig = {
  key: 'root',
  storage,
};

const rootReducer = combineReducers({
  app: appReducer,
  PasswordReset: authPasswordResetReducer,
  authUser: authReducer,
  cmsModel: cmsReducer,
  userBlock: userDetails,
  sliderImage: sliderSlice

});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
