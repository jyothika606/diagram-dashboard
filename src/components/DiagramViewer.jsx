import React, { useState } from "react";

function DiagramViewer({ image }) {

  const [zoom, setZoom] = useState(1);

  const zoomIn = () => {
    setZoom(zoom + 0.2);
  };

  const zoomOut = () => {
    setZoom(zoom - 0.2);
  };

  const resetZoom = () => {
    setZoom(1);
  };

  return (
    <div>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={zoomIn}>Zoom In</button>
        <button onClick={zoomOut}>Zoom Out</button>
        <button onClick={resetZoom}>Reset</button>
      </div>

      {image && (
        <img
          src={image}
          alt="diagram"
          style={{
            transform: `scale(${zoom})`,
            transition: "0.3s",
            maxWidth: "100%"
          }}
        />
      )}

    </div>
  );
}

export default DiagramViewer;