import { createSlice } from "@reduxjs/toolkit";

const sliderSlice = createSlice({
  name: "slidesImage",
  initialState: {
    selectedImage: 0, 
  },
  reducers: {
    setSelectedImage: (state, action) => {
      state.selectedImage = action.payload;
    },
  },
});

export const { setSelectedImage } = sliderSlice.actions;
export default sliderSlice.reducer;
