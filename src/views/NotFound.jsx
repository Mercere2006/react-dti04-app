import React from "react";
import NavBar from "../components/NavBar";
import HeaderCal from "../components/HeaderCal";
import FooterCal from "../components/FooterCal";

export default function NotFound() {
  return (
    <>
      <NavBar />
      <HeaderCal />
      <h1
        style={{ textAlign: "center", marginTop: "100px", fontFamily: "Itim" }}
      >
        404 Page Not Found
      </h1>
      <h1>
        style={{ textAlign: "center", fontFamily: "Noto Sans Thai" }}
        ไม่พบเพจที่คุณต้องการ กรุณาตรวจสอบ URL
      </h1>
      <FooterCal emoji="😂" />
    </>
  );
}
