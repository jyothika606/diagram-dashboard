import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import "./DashBoard.css";

function Dashboard() {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");

  return (
    <div className="dashboard-container">
      <h2 className="title">Simple Diagram Dashboard</h2>

      <UploadBox setImage={setImage} setFileName={setFileName} />

      {fileName && (
        <p className="filename">
          Uploaded File: {fileName}
        </p>
      )}

      <div className="layout">
        <div className="viewer">
          <DiagramViewer image={image} />
        </div>

        <div className="components">
          <ComponentList />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;