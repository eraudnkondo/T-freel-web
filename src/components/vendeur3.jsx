import React from "react";
import axios from "axios";
import { useState } from "react";
import { useParams } from 'react-router-dom';

const Vendeur3 = () => {
  
  const {id}= useParams()

  const [number, setNumber] = useState("");
  const [lieuDepart, setLieuDepart] = useState("");
  const [lieuDarrivé, setLieuDarrivé] = useState("");
  const [nonLivreur, setNomLivreur] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token"));

  function handleSubmit() {
    if (!number || !lieuDepart || !lieuDarrivé || !nonLivreur) {
      alert("Remplisez tous les champs !");
      return;
    }

    const colisData = {
      number: number,
      lieuDepart: lieuDepart,
      lieuDarrivé: lieuDarrivé,
      nonLivreur: nonLivreur,
      idLivreur: parseInt(id),
    };

    const colisUrl = `${import.meta.env.API_URL}/colis`;
    axios
      .post(colisUrl, colisData, {
        headers: {
          Authorization: Bearer`${token}`,
        },
      })
      .then((response) => {
        const data = response.data;
        if (data.error) {
          setError(data.message);
        } else {
          setError("colis ajouté avec succès");
        }
      })
      .catch((error) => {
        if (error.response) {
          setError(
            `Erreur : ${
              error.response.data.message || "Une erreur s'est produite"
            }`
          );
        } else if (error.request) {
          setError("Aucune réponse du serveur.");
        } else {
          setError(`Erreur : ${error.message}`);
        }
      });
  }

  return (
    <div className="relative min-h-screen bg-blue-50">
      <h1 className="absolute top-6 left-6 text-2xl font-semibold">
        Ajout de Colis
      </h1>
      <div className="flex justify-center items-center min-h-screen">
        <div className="p-10 rounded-lg w-[400px]">
          <h2 className="mb-6 text-xl font-semibold text-center">
            Remplir les informations pour l'ajout de Colis
          </h2>

          <div className="mb-4">
            <label className="block text-gray-700">Numéro du Colis</label>
            <input
              type="text"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="Entrez le numéro du Colis"
              className="w-full p-3 border border-gray-300 rounded-lg mt-3 hover:bg-gray-200"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700">Livreur</label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg mt-3 hover:bg-gray-200"
              value={nonLivreur}
              onChange={setNomLivreur}
            >
              <option value="">JEAN</option>
              <option value="">CODJO</option>
              <option value="">QWIOUY</option>
              <option value="">BREAQ</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700">Lieu de Départ</label>
            {lieuDepart}
            <input
              type="text"
              value={lieuDepart}
              onChange={(e) => setLieuDepart(e.target.value)}
              placeholder="Lieu de départ"
              className="w-full p-3 border border-gray-300 rounded-lg mt-3 hover:bg-gray-200"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700">Lieu d’Arrivée</label>
            <input
              type="text"
              value={lieuDarrivé}
              onChange={(e) => setLieuDarrivé(e.target.value)}
              placeholder="Lieu d’arrivée"
              className="w-full p-3 border border-gray-300 rounded-lg mt-3 hover:bg-gray-200"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white w-30 ml-26 py-3 rounded-lg hover:bg-blue-700"
            onClick={handleSubmit}
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vendeur3;
