import { useEffect } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism.css";

export default function PastePreview({ paste }) {
  useEffect(() => {
    Prism.highlightAll();
  }, [paste]);

  return (
    <pre>
      <code className="language-javascript">
        {paste.content}
      </code>
    </pre>
  );
}
