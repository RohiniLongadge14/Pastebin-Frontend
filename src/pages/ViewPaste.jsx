import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosClient";
import PastePreview from "../components/PastePreview";

export default function ViewPaste() {
  const { id } = useParams();
  const [paste, setPaste] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api.get(`/pastes/${id}`)
      .then((res) => setPaste(res.data))
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) return <h2>404 – Paste not found</h2>;
  if (!paste) return <p>Loading...</p>;

  return <PastePreview paste={paste} />;
}
