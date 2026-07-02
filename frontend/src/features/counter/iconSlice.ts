import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface IconState {
  value: boolean;
}

const initialState: IconState = {
  value: false,
};

export const iconSlice = createSlice({
  name: "displayIcon",
  initialState,
  reducers: {
    iconDisplay: (state) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value = true;
    },
    iconHide: (state) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value = false;
    },
  },
});

// Action creators are generated for each case reducer function
export const { iconDisplay, iconHide } = iconSlice.actions;

export default iconSlice.reducer;
