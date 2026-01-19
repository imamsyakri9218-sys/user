import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Booking from "../pages/Booking";
import Confirm from "../pages/Confirm";
import Success from "../pages/Success";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/confirm" element={<Confirm />} />
      <Route path="/success" element={<Success />} />
    </Routes>
  );
}
