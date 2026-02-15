import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ValideAccountPage() {
  const { token } = useParams();
  const registerUrl = `${import.meta.env.VITE_API_URL}/auth/confirm/account`;
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(registerUrl, { headers: { Authorization: `Bearer ${token}` } })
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
          setError(
            error.response.data.message || "Erreur lors de l'inscription"
          );
        } else {
          setError("Impossible de joindre le serveur.");
        }
      });
  }, []);
  return (
    <>
      {error && <p className="text-red-600 text-center mb-4">{error}</p>}
      {successMessage && (
        <p className="text-green-600 text-center mb-4">{successMessage}</p>
      )}

      oui
    </>
  );
}

export default ValideAccountPage;
