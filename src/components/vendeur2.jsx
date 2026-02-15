import React from "react";
import { Link } from "react-router-dom";

function Vendeur2 () {
    return(
    
            <div className="p-16  min-h-[200px] bg-blue-50 pt-28">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-lg font-semibold">Liste des Colis</h1>
                
                <Link to="/seller4">
  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 ">
    Ajouter
  </button>
</Link>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <select className="border border-gray-200 px-3 py-2 ml-16 hover:bg-blue-50 rounded-lg">
                    <option>Tout</option>
                  </select>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher un Numero de Colis"
                    className="border border-gray-200 px-4 py-2 pr-10 hover:bg-gray-100 "
                  />
                  <span className="absolute right-3 top-2.5 text-black">
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M18.319 14.433A8.001 8.001 0 0 0 6.343 3.868a8 8 0 0 0 10.564 11.976l.043.045l4.242 4.243a1 1 0 1 0 1.415-1.415l-4.243-4.242zm-2.076-9.15a6 6 0 1 1-8.485 8.485a6 6 0 0 1 8.485-8.485" clipRule="evenodd"></path></svg>
                  </span>
                </div>
              </div>
              <div className="rounded overflow-hidden ml-16">
                <table className="w-full text-left">
                  <thead className=""> 
                    <tr>
                      <th className="p-3">Numéro</th>
                      <th className="p-3">Livreur</th>
                      <th className="p-3">Lieu de départ</th>
                      <th className="p-3">Lieu d’arrivée</th>
                      <th className="p-3">Statut</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...Array(3)].map((_, index) => (
                      <tr key={index} className="">
                        <td className="p-2">0222001555</td>
                        <td className="p-2">CODJOVI Herick</td>
                        <td className="p-2">Abomey Calavi</td>
                        <td className="p-2">Abomey Calavi</td>
                        <td className="p-2 text-black"> 
                          {index === 0 ? "En Cours" : index === 1 ? "En attente" : "Arrivé"}
                        </td>
                        <td className="p-3">
                          <button
                            className={`px-4 py-2 rounded text-white ${
                              index === 0
                                ? "bg-blue-600 hover:bg-blue-800" 
                                : index === 1
                                ? "bg-gray-500 hover:bg-gray-700"  
                                : "bg-gray-600 hover:bg-gray-700"   
                            }`}
                          >
                            Suivre
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          
        
        
    )
}
export default Vendeur2;