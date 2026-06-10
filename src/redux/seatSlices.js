import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedSeats: [],
  bookedSeats: [],
};

const seatSlice = createSlice({
  name: "seat",
  initialState,
  reducers: {
    addSeat: (state, action) => {
      state.selectedSeats.push(action.payload);
    },

    confirmBooking: (state) => {
      // thêm ghế đang chọn vào ghế đã đặt
      state.bookedSeats.push(...state.selectedSeats);

      // reset ghế đang chọn
      state.selectedSeats = [];
    },
    removeSeat: (state, action) => {
      state.selectedSeats = state.selectedSeats.filter(
        (seat) => seat.soGhe !== action.payload,
      );
    },

    toggleSeat: (state, action) => {
      const seat = action.payload;
      const index = state.selectedSeats.findIndex(
        (item) => item.soGhe === seat.soGhe,
      );

      if (index !== -1) {
        state.selectedSeats.splice(index, 1);
      } else {
        state.selectedSeats.push(seat);
      }
    },

    clearSeats: (state) => {
      state.selectedSeats = [];
    },
  },
});

export const { addSeat, removeSeat, toggleSeat, clearSeats,confirmBooking } =
  seatSlice.actions;

export default seatSlice.reducer;
