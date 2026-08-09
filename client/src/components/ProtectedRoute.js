import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "../utils/axiosInstance";
import { setUser } from "../redux/features/userSlice";
import { hideLoading, showLoading } from "../redux/features/alertSlice";

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const getUser = async () => {
    try {
      dispatch(showLoading());
      const res = await axios.get("/user/get-user");
      dispatch(hideLoading());
      if (res.data.success) {
        dispatch(setUser(res.data.data));
      } else {
        localStorage.removeItem("token");
      }
    } catch (error) {
      dispatch(hideLoading());
      localStorage.removeItem("token");
    }
  };

  useEffect(() => {
    if (!user) {
      getUser();
    }
  }, [user]);

  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (token && !user) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
