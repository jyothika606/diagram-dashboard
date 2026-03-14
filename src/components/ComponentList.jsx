import React, { useState } from "react";
import { componentsData } from "../services/api";

function ComponentList() {

  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h3>Components</h3>

      {componentsData.map((item) => (

        <div
          key={item.id}
          onClick={() => setSelected(item.id)}
          style={{
            padding: "8px",
            margin: "5px",
            cursor: "pointer",
            background: selected === item.id ? "#bde0fe" : "#eee"
          }}
        >
          {item.name}
        </div>

      ))}

    </div>
  );
}

export default ComponentList;