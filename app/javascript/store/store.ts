import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';
import plants from './reducers/plants-reducer';
import loading from './reducers/loading-reducer';
import garden from './reducers/garden-reducer';

const store = configureStore({
  reducer: {
    garden,
    plants,
    loadingStatus: loading,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

export type AppDispatch = typeof store.dispatch;
export default store;
