import Seat from "./Seat";

const SeatRow = ({ row, selectedSeats, setSelectedSeats }) => {

  if (!row.hang) {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "50px repeat(12, 50px)",
          justifyContent: "center",
          marginBottom: "10px",
          fontSize: "30px",
          gap: "15px"
        }}
      >
        <div></div>

        {row.danhSachGhe.map((seat, index) => (
          <div key={index} style={{ textAlign: "center", color: "yellow" }}>
            {seat.soGhe}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "50px repeat(12, 50px)",
        justifyContent: "center",
        marginBottom: "10px",
        gap: "15px"
      }}
    >
      <div className="rowNumber ">{row.hang}</div>

      {row.danhSachGhe.map((seat, index) => (
        <Seat
          key={index}
          seat={seat}
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
        />
      ))}
    </div>
  );
};

export default SeatRow;