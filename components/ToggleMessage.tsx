// components/ToggleMessage.tsx
import React, { useState } from "react";

const ToggleMessage: React.FC = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="card-message">
      <h2>Toggle Message Component</h2>
      <button className="btn btn-primary" onClick={() => setShow(!show)}>
        {show ? "Hide Message" : "Show Message"}
      </button>

      {show && <p style={{ marginTop: "10px" }}>🎉 This is a conditionally rendered message!</p>}
    </div>
  );
};

export default ToggleMessage;
