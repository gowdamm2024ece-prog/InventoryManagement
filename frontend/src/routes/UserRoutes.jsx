import { Routes, Route, Navigate } from "react-router-dom";
import UserDashboard from "../Pages/User/UserDashboard/UserDashboard";

function UserRoutes() {
  return (
    <Routes>
      <Route path="/" element={<UserDashboard />} />
    </Routes>
  );
}

export default UserRoutes;
