import { useEffect, useState } from "react";
import api from "../api/axiosClient";

export default function HealthCheck() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    api.get("/healthz")
      .then(() => setStatus("Backend is UP ✅"))
      .catch(() => setStatus("Backend is DOWN ❌"));
  }, []);

  return <h2>{status}</h2>;
}
