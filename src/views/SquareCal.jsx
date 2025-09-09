import React from "react";
import NavBar from "../components/NavBar";
import HeaderCal from "../components/HeaderCal";
import square from "../assets/square.png";
import FooterCal from "../components/FooterCal";

export default function SquareCal() {
  return (
    <>
      <NavBar />
      <HeaderCal
        titleName="Square Calculator"
        imgName={square}
        titleColor={{ textAlign: "center", color: "gay" }}
      />
      <FooterCal emoji="😍" />
    </>
  );
}
