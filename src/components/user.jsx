import React from "react";
import Acc from "../assets/images/acc.png"; 

function User() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center  ">
    <img src={Acc} alt="acc" className="w-120 h-99 mt-16" />
    <p className="mt-5 text-gray-700 italic text-3xl">
      Le colis recherché n’existe pas
    </p>
  </div>
  );
}

export default User;