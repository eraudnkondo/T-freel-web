import React, { useState } from "react";
import { Link } from "react-router-dom";
import Cod from "../assets/images/cod.png";
import axios from "axios";

const MotPass = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Veuillez entrer votre email.");
      return;
    }

    const forgetpasswordUrl = `${import.meta.env.VITE_API_URL}/auth/forgetpassword`;

    try {
      const response = await axios.post(forgetpasswordUrl, { email });

      if (response.data.success) {
        setMessage("Un email de réinitialisation a été envoyé.");
        setError("");
      } else {
        setError(response.data.message || "Une erreur est survenue.");
        setMessage("");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion au serveur.");
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="flex justify-between items-center mt-20  ">
        <div className="flex justify-center items-center pr-10">
          <img src={Cod} alt="cod" className="w-[600px] " />
        </div>
        <div className=" md:w-2xl p-6 bg-gray-100">
          <h2 className="text-4xl font-bold text-center text-gray-950">
            Vérification du Compte
          </h2>
          <p className="text-center text-gray-500 mt-2">
            Entrez votre mail pour vérification
          </p>
          <form onSubmit={handleSubmit} className="mt-8">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 border border-gray-200 rounded-lg mb-3 hover:bg-gray-200"
              placeholder="email"
              required
            />
            <button
              type="submit"
              className="w-full max-w-[500px] bg-blue-800 text-white py-4 mt-6  m-16 rounded-md hover:bg-blue-900 text-2xl"
            >
              Envoyer
            </button>
            {message && <p className="text-green-600 mt-4 text-center">{message}</p>}
            {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default MotPass;
