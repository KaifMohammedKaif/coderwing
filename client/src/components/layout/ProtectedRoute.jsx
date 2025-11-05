import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../../redux/slices/userSlice";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchuser = async () => {
      if (!userInfo) await dispatch(getProfile());
      else setUser(userInfo);
      setLoading(false);
    };
    fetchuser();
  }, [userInfo, dispatch]);

  if (loading) return <div>Loading...</div>;
  if (!token) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
