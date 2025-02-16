import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "userDetails",
  initialState: {
    isUserBlocked: false, 
  },
  reducers: {
    setUserBlocked: (state, action) => {
      state.isUserBlocked = action.payload;
    },
  },
});

export const { setUserBlocked } = userSlice.actions;
export default userSlice.reducer;
