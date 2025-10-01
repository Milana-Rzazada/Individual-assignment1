// pages/about.tsx
import React from "react";
import Nav from "../components/Nav";

export default function About() {
  return (
    <div className="container">
      <div className="header">
        <h1>About Page</h1>
        <Nav />
      </div>

      <div className="card-about">
        <p>This app was built for Assignment 1: Advanced Front-End Foundations.</p>
        <p>It demonstrates components, props, state, event handling, and conditional rendering.</p>
      </div>
    </div>
  );
}
