import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Conexion from "../assets/Images/conexion.png";
import axios from "axios";

const Inscription = () => {
  const { id } = useParams();

  const [role, setRole] = useState("Client");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!role || !firstName || !lastName || !email || !password) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const formData = {
      
      firstName: firstName,
      lastName: lastName,
      number: number,
      email: email,
        password: password,
        role: role
    };

    const registerUrl = `${import.meta.env.VITE_API_URL}/auth/register/${role}`;

    axios
      .post(registerUrl, formData)
      .then((response) => {
        const data = response.data;
        if (data.error) {
          setError(data.message);
          setSuccessMessage("");
        } else {
          setSuccessMessage("Inscription réussie !");
          setError("");
        }
      })
      .catch((error) => {
        if (error.response) {
          setError(error.response.data.message || "Erreur lors de l'inscription");
        } else {
          setError("Impossible de joindre le serveur.");
        }
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50 mt-20">
      <div className="flex gap-8 w-[1000px]">
        <div className="flex-1 flex justify-center items-center">
          <img className="h-150 w-[150%] object-cover mt-20" src={Conexion} alt="connexion" />
        </div>
        <div className="flex-1 bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-3xl font-bold text-center mb-2">Demande d’inscription</h2>
          <p className="text-center text-lg text-gray-600 mb-6">Créer un Compte T-FREEL</p>

          {error && <p className="text-red-600 text-center mb-4">{error}</p>}
          {successMessage && <p className="text-green-600 text-center mb-4">{successMessage}</p>}

          <form onSubmit={handleSubmit}>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-lg"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="seller">Vendeur</option>
              <option value="delivery">Transporteur</option>
            </select>

            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Prénom"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-1/2 p-3 border border-gray-300 rounded-lg mb-4"
              />
              <input
                type="text"
                placeholder="Nom"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-1/2 p-3 border border-gray-300 rounded-lg mb-4"
              />
            </div>

            <input
              type="email"
              placeholder="Adresse Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            />
<input
              type="tel"
              placeholder="Numero de telephone"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            />

            <p className="text-sm text-gray-600 mb-4">
              Your password must contain one lowercase, one oppercase, one <br/> number and  must be at last 8 charters
            </p>

            <button
              type="submit"
              className="w-full bg-blue-800 text-white text-xl py-3 rounded-lg hover:bg-blue-900"
            >
              S'inscrire
            </button>
          </form>

          <p className="text-center text-sm text-gray-700 mt-4">
            By registering, you agree to our  <a href="#" className="text-blue-500">Terms of Use</a> and<a href="#" className="text-blue-500">Privacy policy</a>.
          </p>
          <p className="text-center mt-2">
            Aready have an account ? <Link to="/login" className="text-blue-600 ">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Inscription;
