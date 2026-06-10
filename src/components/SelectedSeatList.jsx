import { useSelector, useDispatch } from "react-redux";
import { removeSeat,confirmBooking } from "../redux/seatSlices";

const SelectedSeatList = () => {
  const dispatch = useDispatch();

  const selectedSeats = useSelector(
    (state) => state.seat.selectedSeats
  );

  const total = selectedSeats.reduce(
    (sum, seat) => sum + seat.gia,
    0
  );

  return (
    <div style={{ background: "rgba(0,0,0,0.2)", padding: 20, color: "white" }}>
      <h3>DANH SÁCH GHẾ BẠN CHỌN</h3>

      {/* CHÚ THÍCH */}
      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
          <span
            className="gheDuocChon"
            style={{ width: 20, height: 20, margin: 0 }}
          ></span>
          <span style={{ marginLeft: 8 }}>Ghế đã đặt</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
          <span
            className="gheDangChon"
            style={{ width: 20, height: 20, margin: 0 }}
          ></span>
          <span style={{ marginLeft: 8 }}>Ghế đang chọn</span>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <span
            className="ghe"
            style={{ width: 20, height: 20, margin: 0 }}
          ></span>
          <span style={{ marginLeft: 8 }}>Ghế chưa đặt</span>
        </div>
      </div>

      <hr />

      {/* TABLE */}
      <table style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left" }}>Số ghế</th>
            <th style={{ textAlign: "right" }}>Giá</th>
            {selectedSeats.length > 0 && (
              <th style={{ textAlign: "center" }}>Hủy</th>
            )}
          </tr>
        </thead>

        <tbody>
          {selectedSeats.map((seat) => (
            <tr key={seat.soGhe}>
              <td style={{ textAlign: "left", padding: "5px 0" }}>
                {seat.soGhe}
              </td>

              <td style={{ textAlign: "right", padding: "5px 0" }}>
                {seat.gia.toLocaleString()}
              </td>

              <td style={{ textAlign: "center" }}>
                <button
                className="btnRemove"
                  onClick={() =>
                    dispatch(removeSeat(seat.soGhe))
                  }
                  style={{
                    color: "red",
                    fontWeight: "bold",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h4 style={{ textAlign: "right", marginTop: 10 }}>
        Tổng tiền: {total.toLocaleString()} VND
      </h4>
      {/* Nút Đặt Vé */}
                <button 
                onClick={() => dispatch(confirmBooking())}
                className="w-full bg-orange-500 hover:bg-orange-400 text-black font-extrabold
             py-3 rounded-xl tracking-widest uppercase text-sm cursor-pointer
             transition-colors">
                    Đặt Vé
                </button>
    </div>
  );
};

export default SelectedSeatList;