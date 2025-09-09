import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const container = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fa4a1d",
    padding: "10px 40px",
  };

  const menu = {
    listStyleType: "none",
    display: "flex",
    gap: "15px",
  };

  const menuAction = {
    color: "#fece93ff",
    fontWeight: "bold",
  };
  const linkAtion = {
    color: "#fece93ff",
    fontWeight: "bold",
  };
  return (
    <div style={container}>
      <div style={{ fontSize: "30px", fontWeight: "bold", color: "white" }}>
        DTI Calculator
      </div>
      <div>
        <ul style={menu}>
          <li style={menuAction}>
            <Link style={linkAtion} to="/">
              Home
            </Link>
          </li>
          <li style={menuAction}>
            <Link style={linkAtion} to="/calculator/moneyCal">
              Money Cal
            </Link>
          </li>
          <li style={menuAction}>
            <Link style={linkAtion} to="/calculator/squareCal">
              Square Cal
            </Link>
          </li>
          <li style={menuAction}>
            <Link style={linkAtion} to="/calculator/bmrCal">
              BMR Cal
            </Link>
          </li>
          <li style={menuAction}>
            <Link style={linkAtion} to="/calculator/carCal">
              CAR Cal{" "}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
