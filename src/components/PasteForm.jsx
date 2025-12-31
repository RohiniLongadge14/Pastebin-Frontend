import { useState } from "react";
import api from "../api/axiosClient";

export default function PasteForm() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setResultUrl("");

    try {
      const payload = {
        content,
        ...(ttl && { ttl_seconds: Number(ttl) }),
        ...(maxViews && { max_views: Number(maxViews) }),
      };

      const res = await api.post("/pastes", payload);
      setResultUrl(res.data.url);
      setContent("");
      setTtl("");
      setMaxViews("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create paste");
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <textarea
        placeholder="Enter paste content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="TTL (seconds)"
        min="1"
        value={ttl}
        onChange={(e) => setTtl(e.target.value)}
      />

      <input
        type="number"
        placeholder="Max Views"
        min="1"
        value={maxViews}
        onChange={(e) => setMaxViews(e.target.value)}
      />

      <button type="submit">Create Paste</button>

      {/* <button type="button" onClick={() => navigator.clipboard.writeText(resultUrl)}> Copy Link </button> */}

      {resultUrl && (
        <p>
          Share URL: <a href={resultUrl}>{resultUrl}</a>
        </p>
      )}

      {error && <p className="error">{error}</p>}
    </form>
  );
}
