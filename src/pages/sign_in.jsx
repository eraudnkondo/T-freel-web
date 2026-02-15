import React from "react";
import AppBar from "../components/app_bar";
import Inscription from "../components/inscription";

function SignInPage() {
  return (
    <div className="h-screen">
      <AppBar />
      <div>
        <Inscription></Inscription>
      </div>
    </div>
  );
}
export default SignInPage;
