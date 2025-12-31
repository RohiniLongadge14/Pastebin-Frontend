import { Routes, Route } from "react-router-dom";
import CreatePaste from "../pages/CreatePaste";
import ViewPaste from "../pages/ViewPaste";
import HealthCheck from "../pages/HealthCheck";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CreatePaste />} />
      <Route path="/p/:id" element={<ViewPaste />} />
      <Route path="/health" element={<HealthCheck />} />
    </Routes>
  );
}
