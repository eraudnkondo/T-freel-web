import React, { useState } from "react";
import { Link } from "react-router-dom";

const Fenetre1 = ({ closeModal }) => { 
  const [arrivalPlace, setArrivalPlace] = useState(""); 

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Lieu d'arrivée modifié :", arrivalPlace);
    closeModal(); 
  };

  return (
    <div className="flex justify-center items-center  ">
      <div className="bg-gray-200 p-6 rounded-4xl ">
        <h3 className="text-center text-lg font-semibold mb-4">Validation de la livraison en renseignant les informations</h3>
        <form onSubmit={handleSubmit} className="space-y-8 mr-10 ml-10 w-99">
          <label className="block text-gray-700 ">Poids</label>
          <input
            type="text"
            value={arrivalPlace}
            onChange={(e) => setArrivalPlace(e.target.value)}
            placeholder="Nombre de kilos"
            className="w-full p-2 border border-gray-400  rounded-4xl hover:bg-blue-100  "
          />
             <input
             type="text"
             value={arrivalPlace}
             onChange={(e) => setArrivalPlace(e.target.value)}
             placeholder="Disatance estimé"
              className="w-full p-2  border border-gray-400  hover:bg-blue-100 rounded-4xl "
             />
          <button
            type="submit"
            className="w-30 ml-36 bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-700 transition" >
            valider
          </button>
        </form>
      </div>
    </div>
  );
};

export default Fenetre1;