import Layout from "./components/Layout";
import SeatList from "./components/SeatList";
import SelectedSeatList from "./components/SelectedSeatList";

function App() {
  return (
    <Layout>
      <h1 className="text-center text-4xl font-extrabold text-yellow-400 pt-5">
        ĐẶT VÉ XEM PHIM CYBERLEARN.VN
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "40px",
          marginTop: "40px",
        }}
      >
        <div style={{ width: "80%" }}>
          <div
                    className="w-full flex items-end justify-center text-white font-bold text-base pb-2"
                    style={{
                        borderBottom: "50px solid rgb(255, 159, 95)", // phần màn hình màu cam
                        borderLeft: "50px solid transparent",         // cạnh trái trong suốt → tạo góc vát
                        borderRight: "50px solid transparent",        // cạnh phải trong suốt → tạo góc vát
                        filter: "drop-shadow(4px 20px 15px rgba(255,255,255,0.4))", // bóng sáng trắng
                    }}
                >
                    {/* Chữ "Màn hình" đặt tuyệt đối ở giữa dưới hình thang */}
                    <span
                        className="absolute text-white font-bold text-sm"
                        style={{ bottom: "-38px" }} // đẩy xuống trong vùng borderBottom
                    >
                        Màn hình
                    </span>
                </div>

          {/* ✅ KHÔNG TRUYỀN PROPS */}
          <SeatList />
        </div>

        <div style={{ width: "40%" }}>
          {/* ✅ KHÔNG TRUYỀN PROPS */}
          <SelectedSeatList />
        </div>
      </div>
    </Layout>
  );
}

export default App;
