// pages/demo.tsx
import React from "react";
import Nav from "../components/Nav";

export default function Demo() {
  return (
    <div className="container">
      <div className="header">
        <h1>Demo Page</h1>
        <Nav />
      </div>

      <div className="card-demo">
        <h2>Demo Features</h2>
        <p>This page demonstrates navigation and separate components.</p>
      </div>
    </div>
  );
}
