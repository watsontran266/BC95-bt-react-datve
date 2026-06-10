const Layout = ({ children }) => {
  return (
    <div
      style={{
        backgroundImage: "url(/bgmovie.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* LỚP ĐEN MỜ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
        }}
      ></div>

      {/* NỘI DUNG */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
};

export default Layout;