import { createSlice } from '@reduxjs/toolkit';

const cmsSlice = createSlice({
  name: 'cmsModel',
  initialState: {
    getCmsModelData: [''],
  },
  reducers: {
    setCmsModelData: (state, action) => {
      state.getCmsModelData = action.payload;
    },
  },
});

export const { setCmsModelData } = cmsSlice.actions;
export default cmsSlice.reducer;
