// components/Nav.tsx
import Link from "next/link";
import React from "react";

const Nav: React.FC = () => {
  return (
    <nav className="nav">
      <Link href="/" className="btn btn-ghost">Home</Link>
      <Link href="/demo" className="btn btn-ghost">Demo</Link>
      <Link href="/about" className="btn btn-primary" style={{ marginLeft: "auto" }}>About</Link>
    </nav>
  );
};

export default Nav;
