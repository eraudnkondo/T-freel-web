import React, { useState } from "react";
import inscri from "../assets/images/inscri.png";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Connexion = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Remplissez tous les champs !");
      return;
    }

    const form = {
      email: email,
      password: password,
    };

    const connexion = `${import.meta.env.VITE_API_URL}/auth/login`;

    try {
      const response = await axios.post(connexion, form);
      const data = response.data;

      if (data.error) {
        setError(data.message);
      } else {
        setError("");
        console.log(data)
        const token = data.accessToken;
        localStorage.setItem("token", token);
        alert("Connexion réussie !");
        navigate("/liveur2");
      }
    } catch (error) {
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
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen mt-36 bg-blue-50">
      <div className="flex overflow-hidden w-3/4">
        <div className="w-1/2">
          <img
            src={inscri}
            alt="inscri"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-gray-100 p-10 text-center w-1/2 mx-20">
          <h2 className="text-4xl font-bold mb-3">Connexion</h2>
          <p className="text-gray-500 mb-6">Connectez-vous à votre Compte</p>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-4 hover:bg-gray-200 focus:outline-none focus:ring-2 border border-gray-200 rounded-lg"
              required
            />
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                className="w-full p-4 hover:bg-gray-200 focus:outline-none focus:ring-2 border border-gray-200 rounded-lg"
                required
              />
              <span className="absolute right-3 top-4 cursor-pointer">👁</span>
            </div>
            <Link
              to="/pass-word"
              className="text-blue-800 text-sm text-right block"
            >
              Mot de passe oublié ?
            </Link>
            <button
              type="submit"
              className="w-full max-w-[500px] bg-blue-800 text-white p-2 rounded-lg hover:bg-blue-900 text-2xl flex justify-center ml-15"
            >
              Se Connecter
            </button>
            <p className="text-center text-gray-500">
              Pas encore de compte ?{" "}
              <Link to="/sign-in" className="text-blue-800">
                S'inscrire
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Connexion;
