import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getProfile } from "./redux/slices/userSlice";
import { Outlet } from "react-router-dom";
import Header from "./components/layout/Header";

function App() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

export default App;
