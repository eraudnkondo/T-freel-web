import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Livraison5 = () => {
  const [showPasswordFields, setShowPasswordFields] = useState({
    emailPassword: false,
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
    deletePassword: false
  });

  const [userData, setUserData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const api = axios.create({
    baseURL: "http://192.168.100.23:3040",
    headers: {
      "Content-Type": "application/json"
    }
  });

  api.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Non authentifié");

        const decoded = JSON.parse(atob(token.split('.')[1]));
        const response = await api.get(`/users/${decoded.userId}`);

        setUserData({
          nom: response.data.nom || "",
          prenom: response.data.prenom || "",
          telephone: response.data.telephone || "",
          email: response.data.email || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Erreur de chargement");
      }
    };

    fetchUserData();
  }, []);

  const handleSubmitBase = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = {
        "firstName": userData.prenom,
  "lastName": userData.nom,
  "number": userData.telephone,} 

      await api.patch("/users/update/profile", form);
    
      setSuccess("Informations mises à jour !");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de mise à jour");
    } finally {
      setLoading(false);
    }
  };

  const handleChangeEmail = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      email: formData.get("nouvelEmail"),
      password: formData.get("motDePasse")
    };

    setLoading(true);
    try {
      await api.patch("/users/update/mail", data);
      setSuccess("Email mis à jour !");
      setUserData({ ...userData, email: data.email });
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de modification");
    } finally {
      setLoading(false);
    }
  };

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
      await api.patch("/users/update-password", data);
      setSuccess("Mot de passe modifié !");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de modification");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer votre compte ?")) return;

    try {
      await api.delete("/users/delete", {
        data: { motDePasse: e.target.motDePasse.value }
      });
      localStorage.removeItem("token");
      window.location.href = "/connexion";
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de suppression");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-10 flex justify-center z-99">
      <div className="w-full max-w-4xl p-28 rounded-lg">
        {error && <div className="text-red-500 mb-4">{error}</div>}
        {success && <div className="text-green-500 mb-4">{success}</div>}

        {/* Formulaire infos de base */}
        <form onSubmit={handleSubmitBase}>
          <h2 className="text-2xl font-bold mb-10">Compte Utilisateur</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-6">
            {/* nom, prénom, tel */}
            <div>
              <label className="block text-gray-700">Nom</label>
              <input
                type="text"
                value={userData.nom}
                placeholder="Entre votre nom d'utilisation"
                onChange={(e) => setUserData({ ...userData, nom: e.target.value })}
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10"
              />
            </div>
            <div>
              <label className="block text-gray-700">Prénom</label>
              <input
                type="text"
                value={userData.prenom}
                placeholder="Entrer votre prenom d'utilisation"
                onChange={(e) => setUserData({ ...userData, prenom: e.target.value })}
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-700">Téléphone</label>
              <input
                type="tel"
                placeholder="Entrer votre numero de téléphone"
                value={userData.telephone}
                onChange={(e) => setUserData({ ...userData, telephone: e.target.value })}
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-55 ml-70 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
            disabled={loading}
          >
            {loading ? "Chargement..." : "Enregistrer les Modifications"}
          </button>
        </form>
        <form onSubmit={handleChangeEmail} className="mt-8">
          <h3 className="text-xl font-semibold">Changement d'email</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="relative">
              <label className="block text-gray-700">Mot de passe</label>
              <input
                type={showPasswordFields.emailPassword ? "text" : "password"}
                name="motDePasse"
                placeholder="Entrer votre mot de passe"
                required
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10 pr-10"
              />
              <span
                onClick={() =>
                  setShowPasswordFields(prev => ({
                    ...prev,
                    emailPassword: !prev.emailPassword
                  }))
                }
                className="absolute right-4 top-[38px] cursor-pointer"
              >
                {showPasswordFields.emailPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <div>
              <label className="block text-gray-700 ml-10">Ancien email</label>
              <input
                type="email"
                name="ancienEmail"
                defaultValue={userData.email}
                 placeholder="Entre votre ancien email"
                className="w-[110%] ml-10 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-700">Nouvel email</label>
              <input
                type="email"
                name="nouvelEmail"
                required
                placeholder="Entrer votre nouveau email"
                className="w-90 px-4 py-2 border border-gray-200 hover:bg-blue-100 rounded-lg h-10"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-55 ml-70 mt-4 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
            disabled={loading}
          >
            {loading ? "Chargement..." : "Enregistrer les Modifications"}
          </button>
          </form>
          <form onSubmit={handleChangePassword} className="mt-8">
  <h3 className="text-xl font-semibold">Changement de mot de passe</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 mr-10">
    {["ancienMotDePasse", "nouveauMotDePasse", "confirmation"].map((field, i) => (
      <div
        key={field}
        className={`relative ${
          field === "nouveauMotDePasse" ? "ml-15" : ""
        } ${i === 2 ? "col-span-1 mt-5" : ""}`}
      >
        <label className="block text-gray-700">
          {field === "ancienMotDePasse"
            ? "Ancien mot de passe"
            : field === "nouveauMotDePasse"
            ? "Nouveau mot de passe"
            : "Confirmation"}
        </label>
        <input
          type={showPasswordFields[field] ? "text" : "password"}
          name={field}
          required
          placeholder={
            field === "confirmation"
              ? "Confirmez le mot de passe"
              : field === "nouveauMotDePasse"
              ? "Nouveau mot de passe"
              : "Ancien mot de passe"
          }
          className="w-90 px-4 py-5 border border-gray-200 hover:bg-blue-100 rounded-lg h-10 pr-10"
        />
        <span
          onClick={() =>
            setShowPasswordFields(prev => ({
              ...prev,
              [field]: !prev[field]
            }))
          }
          className="absolute -right-1/8 top-[40px] cursor-pointer"
        >
          {showPasswordFields[field] ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>
    ))}
  </div>
  <button
    type="submit"
    className="w-55 mt-4 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900 ml-70"
    disabled={loading}
  >
    {loading ? "Chargement..." : "Enregistrer les Modifications"}
  </button>
</form>
        <form onSubmit={handleDeleteAccount} className="mt-8">
          <div className="relative mt-20">
            <label className="block text-gray-700">Mot de passe</label>
            <input
              type={showPasswordFields.deletePassword ? "text" : "password"}
              name="motDePasse"
              required
              className="w-90 px-6 py-2 border rounded-md border-gray-200 hover:bg-gray-200 pr-10"
            />
            <span
              onClick={() =>
                setShowPasswordFields(prev => ({
                  ...prev,
                  deletePassword: !prev.deletePassword
                }))
              }
              className="absolute right-80 top-[38px] cursor-pointer"
            >
              {showPasswordFields.deletePassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <button
            type="submit"
             placeholder="Entrer votre mot de passe"
            className="w-50 mt-6 bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900"
            disabled={loading}
          >
            {loading ? "Suppression..." : "Supprimer le compte"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Livraison5;
