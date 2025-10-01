// pages/index.tsx
import React from "react";
import Nav from "../components/Nav";
import Counter from "../components/counter";
import ToggleMessage from "../components/ToggleMessage";

export default function Home() {
  return (
    <div className="container">
      <div className="header">
        <h1>Welcome to My Assignment 1 in Advanced Front-End Programming</h1>
        <Nav />
      </div>

      <div className="card-home">
        <h2>Home Page</h2>
        <p>This is the home page of my Next.js app. Navigate using the menu above.</p>
      </div>

      {/* Components with state and events */}
      <Counter />
      <ToggleMessage />
    </div>
  );
}
