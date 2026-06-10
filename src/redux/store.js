import { configureStore } from "@reduxjs/toolkit";
import seatReducer from "./seatSlices";

export const store = configureStore({
  reducer: {
    seat: seatReducer,
  },
});