import { useState, useEffect } from "react";
import axios from "axios";
import Fenetre from "./Fenetre";
import Fenetre1 from "./fenetre1";
import { useNavigate } from "react-router-dom";

const Livraison2 = () => {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showModal1, setShowModal1] = useState(false);
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [parcels, setParcels] = useState([]);
  const navigate = useNavigate();

  const API_URL = "http://192.168.100.23:3040/colis";

  // Données statiques de repli
  const staticParcels = [
    {
      number: "0222001555",
      deliveryMan: "CODJOVI Herick",
      departure: "Abomey Calavi",
      arrival: "Abomey Calavi",
      validation: "Validé",
      status: "En Attente",
    },
    {
      number: "0222001666",
      deliveryMan: "DOSSOU Rodrigue",
      departure: "Cotonou",
      arrival: "Parakou",
      validation: "Validé",
      status: "En Cours",
    },
  ];

  const filteredParcels = parcels.filter((parcel) =>
    parcel.number.includes(search)
  );

  const openModal = (parcel) => {
    setSelectedParcel(parcel);
    setShowModal(true);
  };

  const openModal1 = () => {
    setShowModal1(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setShowModal1(false);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/sign-up");
      return;
    }

    const fetchParcels = async () => {
      try {
        console.log(` headers: {
            Authorization: Bearer ${token},
          }`)
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/colis`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log('data', response.data)
        setParcels(response.data);
      } catch (error) {
        console.error("API error, using static data:", error);
        // Utilisation des données statiques en cas d'erreur
        setParcels(staticParcels);
      } finally {
        setLoading(false);
      }
    };

    fetchParcels();
  }, []);

  if (loading) {
    return <div>Chargement en cours...</div>;
  }

  return (
    <div className="p-6 bg-blue-50 min-h-[200px]">
      <h2 className="text-2xl font-semibold mb-28">Liste des Colis</h2>

      {/* Le reste du code reste identique */}
      <div className="flex justify-between items-center mb-8">
        <select className="p-2 border border-gray-200 rounded">
          <option>Tout</option>
        </select>
        <div className="flex items-center border border-gray-300 rounded-lg hover:bg-blue-100">
          <input
            type="text"
            placeholder="Rechercher Un Numéro De Colis"
            className="p-2 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="ml-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M14.385 15.446a6.75 6.75 0 1 1 1.06-1.06l5.156 5.155a.75.75 0 1 1-1.06 1.06zm-7.926-1.562a5.25 5.25 0 1 1 7.43-.005l-.005.005l-.005.004a5.25 5.25 0 0 1-7.42-.004"
                clipRule="evenodd"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      <table className="w-full ml-16 mt-20">
        <thead>
          <tr className="text-left">
            <th className="p-3">Numéro</th>
            <th className="p-3">Livreur</th>
            <th className="p-3">Lieu de départ</th>
            <th className="p-3">Lieu d’arrivée</th>
            <th className="p-3">Validation</th>
            <th className="p-3">Statut</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredParcels.map((parcel, index) => (
            <tr key={index}>
              <td className="p-3">{parcel.number}</td>
              <td className="p-3">{parcel.deliveryMan}</td>
              <td className="p-3">{parcel.departure}</td>
              <td className="p-3">{parcel.arrival}</td>
              <td className="p-3">
                <span
                  className={`px-3 py-1 text-white rounded-lg ${
                    parcel.validation === "Validé"
                      ? "bg-blue-800 hover:bg-blue-900"
                      : "bg-gray-500"
                  }`}
                >
                  {parcel.validation}
                </span>
              </td>
              <td className="p-3">{parcel.status}</td>
              <td className="p-3">
                <button
                  className="bg-gray-500 text-white px-3 py-1 rounded-lg hover:bg-gray-600 mr-2"
                  onClick={() => openModal(parcel)}
                >
                  Modifier
                </button>
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-700"
                  onClick={openModal1}
                >
                  Valider
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modals */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/65">
          <div className="rounded-4xl shadow-lg bg-gray-300 w-1/3">
            <Fenetre closeModal={closeModal} />
          </div>
        </div>
      )}

      {showModal1 && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/60">
          <div className="w-96">
            <Fenetre1 closeModal={closeModal} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Livraison2;