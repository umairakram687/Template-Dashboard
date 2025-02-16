import { createSlice } from '@reduxjs/toolkit';

export const authPasswordResetSlice = createSlice({
  name: 'authPasswordReset',
  initialState: {
    getforgetEmail: '',
  },
  reducers: {
    setForgetEmail: (state, action) => {
      state.getforgetEmail = action.payload;
    },
  },
});

export const { setForgetEmail } = authPasswordResetSlice.actions;
export default authPasswordResetSlice.reducer;
