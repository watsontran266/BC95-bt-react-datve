import { useDispatch, useSelector } from "react-redux";
import { toggleSeat } from "../redux/seatSlices";

const Seat = ({ seat }) => {
  const dispatch = useDispatch();

  const { selectedSeats, bookedSeats } = useSelector(
    (state) => state.seat
  );

  // ✅ kiểm tra ghế đang chọn
  const isSelected = selectedSeats.find(
    (item) => item.soGhe === seat.soGhe
  );

  // ✅ kiểm tra ghế đã đặt
  const isBooked = bookedSeats.find(
    (item) => item.soGhe === seat.soGhe
  );

  let classSeat = "ghe";

  if (isBooked) {
    classSeat = "gheDuocChon";   // màu cam
  } else if (isSelected) {
    classSeat = "gheDangChon";   // màu xanh
  }

  return (
    <button
      className={classSeat}
      onClick={() => !isBooked && dispatch(toggleSeat(seat))}
    >
      {seat.soGhe}
    </button>
  );
};

export default Seat;