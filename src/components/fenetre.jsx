import React, { useState } from "react";

const Fenetre = ({ closeModal }) => { // Ajout de closeModal en prop
  const [arrivalPlace, setArrivalPlace] = useState(""); 

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Lieu d'arrivée modifié :", arrivalPlace);
    closeModal(); // Fermer le modal après soumission
  };

  return (
    <div className="flex justify-center items-center  ">
      <div className="bg-gray-300 p-6  rounded-4xl w-96">
        <h3 className="text-center text-lg font-semibold ">
          Modifier le lieu d'arrivée
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-gray-700">Lieu d'arrivée</label>
          <input
            type="text"
            value={arrivalPlace}
            onChange={(e) => setArrivalPlace(e.target.value)}
            placeholder="Lieu d'arrivée"
            className="w-full p-2 border border-gray-400 rounded-4xl focus:outline-none hover:bg-blue-100"
          />
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-700 transition"
            >
              Modifier
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Fenetre;