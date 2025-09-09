import React from "react";

export default function FooterCal({ emoji }) {
  const footStyle = {
    fontFamily: "Itim",
    fontSize: "20px",
  };
  return (
    <div
      style={{ textAlign: "center", marginTop: "100px", marginBottom: "20px" }}
    >
      <span style={footStyle}>Created by Oil {emoji}</span>
      <br />
      <span style={footStyle}>Copyright © 2025 Southeast Asia University</span>
    </div>
  );
}
