import React from "react";
import AppBar from "../components/app_bar"; // Vérifie que le nom du fichier est correct
import Reset from "../components/Reset"; // Vérifie également ce fichier

function ReiniPage() {
  return (
    <div className="h-screen">
      <AppBar />
      <div>
        <Reset></Reset>
      </div>
    </div>
  );
}

export default ReiniPage;