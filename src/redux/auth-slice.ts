import { createSlice } from '@reduxjs/toolkit';
import { AuthStoreSliceType } from 'src/types';

const initialState: AuthStoreSliceType = {
  getAuthUser: false,
  getRememberMe: false,
  getValidUser: false,
  getUserInfo: {
    token: '',
    data: {
      userName: '',
      id: '',
      email: '',
      profileImage: '',
    },
  },
};

export const authUserSlice = createSlice({
  name: 'authUser',
  initialState,
  reducers: {
    setAuthUser: (state, action) => {
      state.getAuthUser = action.payload;
    },
    setUserInfo: (state, action) => {
      state.getUserInfo = action.payload;
    },
    setRememberMe: (state, action) => {
      state.getRememberMe = action.payload;
    },
    setValidUser:(state, action)=>{
      state.getValidUser = action.payload;
    }
  },
});

export const { setAuthUser, setUserInfo, setRememberMe, setValidUser } = authUserSlice.actions;
export default authUserSlice.reducer;
