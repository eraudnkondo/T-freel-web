import React, { useState, useEffect } from "react";
import axios from "axios";

const Livraison5 = () => {
  const [showPassword, setShowPassword] = useState(false);
  // États pour les données utilisateur
  const [userData, setUserData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: ""
  });

  // États pour les requêtes API
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Configuration Axios
  const api = axios.create({
    baseURL: "http://votre-api.com/api",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  // Récupérer les données utilisateur au montage
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get("/utilisateur");
        setUserData({
          nom: response.data.nom,
          prenom: response.data.prenom,
          telephone: response.data.telephone,
          email: response.data.email
        });
      } catch (err) {
        setError("Erreur de chargement des données utilisateur");
      }
    };
    fetchUserData();
  }, []);

  // Soumission des informations de base
  const handleSubmitBase = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put("/utilisateur", userData);
      setSuccess("Informations mises à jour avec succès");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de mise à jour");
    } finally {
      setLoading(false);
    }
  };

  // Soumission du changement d'email
  const handleChangeEmail = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      ancienEmail: formData.get("ancienEmail"),
      nouvelEmail: formData.get("nouvelEmail"),
      motDePasse: formData.get("motDePasse")
    };

    setLoading(true);
    try {
      await api.patch("/utilisateur/email", data);
      setSuccess("Email modifié avec succès");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de modification d'email");
    } finally {
      setLoading(false);
    }
  };

  // Soumission du changement de mot de passe
  const handleChangePassword = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      ancienMotDePasse: formData.get("ancienMotDePasse"),
      nouveauMotDePasse: formData.get("nouveauMotDePasse"),
      confirmation: formData.get("confirmation")
    };

    if (data.nouveauMotDePasse !== data.confirmation) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    setLoading(true);
    try {
      await api.patch("/utilisateur/mot-de-passe", data);
      setSuccess("Mot de passe modifié avec succès");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de modification du mot de passe");
    } finally {
      setLoading(false);
    }
  };

  // Suppression du compte
  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer votre compte ?")) return;

    setLoading(true);
    try {
      await api.delete("/utilisateur", {
        data: { motDePasse: e.target.motDePasse.value }
      });
      localStorage.removeItem("token");
      window.location.href = "/connexion";
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de suppression du compte");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-10 flex justify-center z-99">
      <div className="w-full max-w-4xl p-28 rounded-lg">
        {error && <div className="text-red-500 mb-4">{error}</div>}
        {success && <div className="text-green-500 mb-4">{success}</div>}

        <h2 className="text-2xl font-bold mb-10">Compte Utilisateur</h2>
        
        {/* Formulaire de base - Ajout des value et onChange */}
        <form onSubmit={handleSubmitBase}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-6">
            <div>
              <label className="block text-gray-700">Nom</label>
              <input 
                type="text" 
                value={userData.nom}
                onChange={(e) => setUserData({...userData, nom: e.target.value})}
                placeholder="Entrer votre Nom d'utilisateur" 
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
              />
            </div>
            <div>
              <label className="block text-gray-700">Prénom</label>
              <input 
                type="text" 
                value={userData.prenom}
                onChange={(e) => setUserData({...userData, prenom: e.target.value})}
                placeholder="Entrer le Prénom d'utilisateur" 
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
              />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-700">Numéro de téléphone</label>
              <input 
                type="tel" 
                value={userData.telephone}
                onChange={(e) => setUserData({...userData, telephone: e.target.value})}
                placeholder="Entrer votre Numéro de téléphone" 
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="w-55 ml-70 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
            disabled={loading}
          >
            {loading ? "En cours..." : "Enregistrer les Modifications"}
          </button>
        </form>

        {/* Formulaire changement d'email - Ajout du onSubmit */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold">Changement d'adresse Email</h3>
          <form onSubmit={handleChangeEmail}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="relative">
                <label className="block text-gray-700">Mot de Passe</label>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="motDePasse"
                  placeholder="Entrer votre Mot de Passe" 
                  className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
                />
                {/* Bouton oeil gardé */}
              </div>
              <div>
                <label className="block text-gray-700 ml-10">Ancienne adresse Email</label>
                <input 
                  type="email" 
                  name="ancienEmail"
                  defaultValue={userData.email}
                  placeholder="Entrer votre Ancienne adresse email" 
                  className="w-[110%] ml-10 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
                />
              </div>
              <div className="col-span-2">
                <label className="block text-gray-700">Nouvelle Adresse Email</label>
                <input 
                  type="email" 
                  name="nouvelEmail"
                  placeholder="Entrer votre Nouvelle adresse email" 
                  className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
                />
              </div>
            </div>
            <button 
              type="submit" 
              className="w-55 ml-70 mt-4 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
              disabled={loading}
            >
              {loading ? "En cours..." : "Enregistrer les Modifications"}
            </button>
          </form>
        </div>

        {/* Formulaire changement mot de passe - Ajout du onSubmit */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold">Changement de Mot de Passe</h3>
          <form onSubmit={handleChangePassword}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* Les champs existants gardés avec ajout des name */}
              <div className="relative">
                <label className="block text-gray-700">Ancien Mot de Passe</label>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="ancienMotDePasse"
                  placeholder="Entrer votre Ancien Mot de Passe" 
                  className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
                />
              </div>
              <div className="relative">
                <label className="block text-gray-700 ml-10">Nouveau Mot de Passe</label>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="nouveauMotDePasse"
                  placeholder="Entrer votre Nouveau Mot de Passe" 
                  className="w-[110%] ml-10 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10" 
                />
              </div>
              <div className="relative col-span-2 mt-5">
                <label className="block text-gray-700">Confirmation</label>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="confirmation"
                  placeholder="Confirmez votre Mot de Passe" 
                  className="w-90 px-4 py-2 border border-gray-200 hover:bg-gray-200 rounded-md" 
                />
              </div>
            </div>
            <button 
              type="submit" 
              className="w-55 mt-4 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900 ml-70"
              disabled={loading}
            >
              {loading ? "En cours..." : "Enregistrer les Modifications"}
            </button>
          </form>
        </div>

        {/* Suppression de compte - Ajout du onSubmit */}
        <div className="mt-8">
          <form onSubmit={handleDeleteAccount}>
            <div className="relative mt-20">
              <label className="block text-gray-700">Mot de Passe</label>
              <input 
                type={showPassword ? "text" : "password"} 
                name="motDePasse"
                placeholder="Entrer votre Mot de Passe" 
                className="w-90 px-6 py-2 border rounded-md border-gray-200 hover:bg-gray-200" 
              />
            </div>
            <button 
              type="submit" 
              className="w-50 mt-18 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
              disabled={loading}
            >
              {loading ? "Suppression..." : "Supprimer le Compte"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Livraison5;