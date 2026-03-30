import {
  createAsyncThunk,
  createSelector,
  createSlice,
  type PayloadAction
} from '@reduxjs/toolkit';

import { productMatchesQuery } from '../../lib/fuzzySearch';
import type { SortOption, MenuProduct } from '../../types';
import type { RootState } from '../../app/store';
import { fetchMenuFromApi } from './menuApi';

interface MenuState {
  items: MenuProduct[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  searchQuery: string;
  sortBy: SortOption;
}

const initialState: MenuState = {
  items: [],
  status: 'idle',
  error: null,
  searchQuery: '',
  sortBy: 'name'
};

const dedupeProducts = (products: MenuProduct[]): MenuProduct[] => {
  const seen = new Set<string>();

  return products.filter((product) => {
    // The assignment defines duplicates by identical name, price, and category.
    const key = `${product.name}|${product.price}|${product.category}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
};

const sortProducts = (
  products: MenuProduct[],
  sortBy: SortOption
): MenuProduct[] => {
  const orderedProducts = [...products];

  orderedProducts.sort((left, right) => {
    if (sortBy === 'price') {
      return left.price - right.price;
    }

    return left[sortBy].localeCompare(right[sortBy]);
  });

  return orderedProducts;
};

export const fetchMenu = createAsyncThunk<MenuProduct[]>(
  'menu/fetchMenu',
  // Fetching and deduping happen in the thunk so reducers stay focused on state transitions.
  async () => dedupeProducts(await fetchMenuFromApi())
);

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenu.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMenu.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchMenu.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unable to load the menu.';
      });
  }
});

export const { setSearchQuery, setSortBy } = menuSlice.actions;

export const selectMenuState = (state: RootState): MenuState => state.menu;

export const selectMenuItems = createSelector(
  [selectMenuState],
  (menuState) => menuState.items
);

export const selectMenuStatus = createSelector(
  [selectMenuState],
  (menuState) => menuState.status
);

export const selectMenuError = createSelector(
  [selectMenuState],
  (menuState) => menuState.error
);

export const selectSearchQuery = createSelector(
  [selectMenuState],
  (menuState) => menuState.searchQuery
);

export const selectSortBy = createSelector(
  [selectMenuState],
  (menuState) => menuState.sortBy
);

export const selectVisibleMenuItems = createSelector(
  [selectMenuItems, selectSearchQuery, selectSortBy],
  // Derived selector keeps search/sort logic centralized and memoized.
  (items, searchQuery, sortBy) =>
    sortProducts(
      items.filter((product) => productMatchesQuery(product, searchQuery)),
      sortBy
    )
);

export default menuSlice.reducer;
