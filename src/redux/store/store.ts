import { configureStore, combineSlices } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import {KeychainStorage} from '../encryption/KeychainStorage';
import authReducer from '../reducers/authReducer';
import loaderReducer from '../reducers/loaderReducer';
import toastReducer from '../reducers/toastReducer';
import errorScreenReducer from '../reducers/errorReducer';
import popupReducer from '../reducers/popupReducer';
import langReducer from '../reducers/langReducer';
import themeReducer from '../reducers/themeReducer';

// Redux persist configuration
const persistConfig = {
  key: 'root',
  storage: KeychainStorage,
};

// Combining all redux states and storing it in on local store
// If you don't want to store any redux state on local store then remove persistReducer()
const rootReducer = combineSlices({
  auth: persistReducer(persistConfig, authReducer),
  loader: persistReducer(persistConfig, loaderReducer),
  toast: persistReducer(persistConfig, toastReducer),
  errorScreen: persistReducer(persistConfig, errorScreenReducer),
  popup: persistReducer(persistConfig, popupReducer),
  lang: persistReducer(persistConfig, langReducer),
  theme: persistReducer(persistConfig, themeReducer),
  // Add other reducers here as needed
  // e.g., user: persistReducer(persistConfig, userReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  devTools: false,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;