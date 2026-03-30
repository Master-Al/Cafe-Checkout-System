import { combineReducers, configureStore } from '@reduxjs/toolkit';

import cartReducer from '../features/cart/cartSlice';
import menuReducer from '../features/menu/menuSlice';

// Feature reducers are split by domain to keep menu loading and cart behavior independent.
const rootReducer = combineReducers({
  menu: menuReducer,
  cart: cartReducer
});

export type RootState = ReturnType<typeof rootReducer>;

export const createStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: preloadedState as RootState | undefined
  });

export const store = createStore();

export type AppStore = ReturnType<typeof createStore>;
export type AppDispatch = AppStore['dispatch'];
