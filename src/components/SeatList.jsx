import data from "../data/danhSachGhe.json";
import SeatRow from "./SeatRow";

const SeatList = ({ selectedSeats, setSelectedSeats }) => {
  return (
    <div className="mt-10">
      {data.map((row, index) => (
        <SeatRow
          key={index}
          row={row}
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
        />
      ))}
    </div>
  );
};

export default SeatList;