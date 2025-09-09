import React from "react";
import NavBar from "../components/NavBar";
import HeaderCal from "../components/HeaderCal";
import bmr from "../assets/bmr.png";
import FooterCal from "../components/FooterCal";

export default function BmrCal() {
  return (
    <>
      <NavBar />
      <HeaderCal
        titleName="BMR Calculator"
        imgName={bmr}
        titleColor={{ textAlign: "center", color: "red" }}
      />
      <FooterCal emoji="😭" />
    </>
  );
}
