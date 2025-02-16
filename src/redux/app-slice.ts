import { createSlice } from '@reduxjs/toolkit';

export const appSlice = createSlice({
  name: 'app',
  initialState: {
    filterName: '',
  },
  reducers: {
    setFilterName: (state, action) => {
      state.filterName = action.payload;
    },
  },
});

export const { setFilterName } = appSlice.actions;
export default appSlice.reducer;
