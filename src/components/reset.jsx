import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import secure from "../assets/images/secure.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Reset() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      setMessage("");
      return;
    }

    if (!token) {
      setError("Lien de réinitialisation invalide ou expiré.");
      return;
    }

    const newUrl = `${import.meta.env.VITE_API_URL}/auth/newpassword`;

    try {
      const response = await axios.post(newUrl, { email, password, token });

      if (response.data.success) {
        setMessage("Mot de passe réinitialisé avec succès !");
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
    <div className="flex items-center justify-center min-h-screen mt-20 bg-blue-50">
      <div className="flex flex-col md:flex-row p-5 gap-8 w-full max-w-4xl">
        <div className="hidden md:flex items-center justify-center w-4/2">
          <img src={secure} alt="secure" className="object-cover" />
        </div>

        <div className="md:w-2/2 p-6 shadow-lg bg-gray-100">
          <h2 className="text-4xl font-bold text-center p-4">Réinitialisation</h2>
          <p className="text-gray-600 text-center mb-8">Réinitialiser votre mot de passe</p>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="hover:bg-gray-100 w-full px-4 py-4 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Email"
                required
              />
            </div>

            <div className="mb-4 relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="hover:bg-gray-100 w-full px-4 py-4 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Mot de passe"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-5 text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="mb-6 relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="hover:bg-gray-100 w-full px-4 py-4 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Confirmer le mot de passe"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-5 text-gray-600"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-800 text-white text-2xl py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Réinitialiser
            </button>
          </form>

          {message && <p className="text-green-600 text-center mt-4">{message}</p>}
          {error && <p className="text-red-600 text-center mt-4">{error}</p>}

          <div className="text-center mt-4">
            <Link to="/" className="text-sm text-blue-600 hover:underline">
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reset;
