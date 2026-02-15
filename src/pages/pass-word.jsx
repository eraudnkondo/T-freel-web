import React from "react";
import AppBar from "../components/app_bar";
import MotPass from "../components/mot_pass";

function PassWordPage() {
  return (
    <div className="h-screen">
      <AppBar />
      <div>
        <MotPass></MotPass>
      </div>
    </div>
  );
}
export default PassWordPage;
