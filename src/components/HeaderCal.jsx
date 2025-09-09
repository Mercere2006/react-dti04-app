import React from "react";

export default function HeaderCal(props) {
  const { titleName, imgName, titleColor } = props;
  return (
    <div>
      <h1 style={titleColor}>{titleName}</h1>
      <img
        style={{ display: "block", margin: "0 auto", width: "100px" }}
        src={imgName}
        alt=""
      />
    </div>
  );
}

// export default function HeaderCal(props) {
//   return (
//     <div>
//       <h1 style={{ textAlign: "center", color: "blue" }}></h1>
//       {props.titleName}
//       <img
//         style={{ display: "block", margin: "0 auto", width: "100px" }}
//         src="{imgName} alt="
//       />
//     </div>
//   );
// }

// import React from "react";
// export default function HeaderCal) {
//   return (
//     <div>
//       <h1 style={{ textAlign: "center", color: "blue" }}></h1>
//       {titleName}
//       <img
//         style={{ display: "block", margin: "0 auto", width: "100px" }}
//         src="{imgName} alt="
//       />
//     </div>
//   )
// }

// import React from "react";
// export default function HeaderCal(props) {
//   const {titleName, imgName} = props
//   return (
//     <div>
//       <h1 style={{ textAlign: "center", color: "blue" }}></h1>
//       {titleName}
//       <img
//         style={{ display: "block", margin: "0 auto", width: "100px" }}
//         src="{imgName} alt="
//       />
//     </div>
//   )
// }
