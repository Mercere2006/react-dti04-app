import React from "react";
import NavBar from "../components/NavBar";
import HeaderCal from "../components/HeaderCal";
import car from "../assets/car.png";
import FooterCal from "../components/FooterCal";

export default function CarCal() {
  return (
    <>
      <NavBar />
      <HeaderCal
        titleName="Car Calculator"
        imgName={car}
        titleColor={{ textAlign: "center", color: "orange" }}
      />
      <FooterCal emoji="👌" />
    </>
  );
}
