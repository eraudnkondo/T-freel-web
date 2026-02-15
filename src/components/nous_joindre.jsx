import React, { useState } from "react";
import contact_img from "../assets/images/nsj.png";
import axios from "axios";

function NousJoindre() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_API_URL}`;

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !phone || !subject || !message) {
      alert("Remplissez tous les champs !");
      return;
    }

    const formData = {
      name,
      email,
      phone,
      subject,
      message,
    };

    axios
      .post(`${API_URL}/contact`, formData)
      .then((response) => {
        const data = response.data;
        if (data.error) {
          setError(data.message);
        } else {
          setError("");
          alert("Message envoyé avec succès !");
          // Réinitialiser les champs du formulaire
          setName("");
          setEmail("");
          setPhone("");
          setSubject("");
          setMessage("");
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
    <div className="min-h-screen-[200px] flex flex-col justify-between mt-40 bg-blue-50 ">
      <div className="">
        <h2 className="text-4xl font-bold text-center text-blue-800">
          Nous Joindre
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 lg:mx-36 mt-20 ">
          <div className="bg-gray-100 shadow-lg rounded-lg text-center">
            <div className="flex justify-center mr-60">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={40}
                height={40}
                viewBox="0 0 20 20"
                className="text-blue-800 mt-4"
              >
                <path
                  fill="currentColor"
                  d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608a17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42a18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
                />
              </svg>
            </div>
            <h3 className="text-blue-800 font-semibold text-xl">
              Numéro de téléphone <br /> du contact
            </h3>
            <p className="mt-1 text-gray-700">
              Appelez-nous au +233 0206611760. Chaque jour, du <br /> lundi au vendredi
              de 9h à 17h.
            </p>
          </div>

          {/* Carte Email */}
          <div className="bg-gray-100 p-6 shadow-lg rounded-lg text-center">
            <div className="flex justify-center mb-2 text-blue-800 mr-60">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={40}
                height={40}
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M5 5h13a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m0 1c-.5 0-.94.17-1.28.47l7.78 5.03l7.78-5.03C18.94 6.17 18.5 6 18 6zm6.5 6.71L3.13 7.28C3.05 7.5 3 7.75 3 8v9a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V8c0-.25-.05-.5-.13-.72z"
                />
              </svg>
            </div>
            <h3 className="text-blue-800 font-semibold">Notre adresse e-mail</h3>
            <p className="mt-2 text-gray-700">
              Envoyez-nous un e-mail à hello@pollvite.com, et vous recevrez une
              réponse dans les 3 heures.
            </p>
          </div>

          <div className="bg-gray-100 shadow-lg rounded-lg text-center">
            <div className="flex justify-center mb-2 text-blue-800 mr-60">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={40}
                height={40}
                viewBox="0 0 1024 1024"
              >
                <path
                  fill="currentColor"
                  d="M464 512a48 48 0 1 0 96 0a48 48 0 1 0-96 0m200 0a48 48 0 1 0 96 0a48 48 0 1 0-96 0m-400 0a48 48 0 1 0 96 0a48 48 0 1 0-96 0m661.2-173.6c-22.6-53.7-55-101.9-96.3-143.3a444.4 444.4 0 0 0-143.3-96.3C630.6 75.7 572.2 64 512 64h-2c-60.6.3-119.3 12.3-174.5 35.9a445.4 445.4 0 0 0-142 96.5c-40.9 41.3-73 89.3-95.2 142.8c-23 55.4-34.6 114.3-34.3 174.9A449.4 449.4 0 0 0 112 714v152a46 46 0 0 0 46 46h152.1A449.4 449.4 0 0 0 510 960h2.1c59.9 0 118-11.6 172.7-34.3a444.5 444.5 0 0 0 142.8-95.2c41.3-40.9 73.8-88.7 96.5-142c23.6-55.2 35.6-113.9 35.9-174.5c.3-60.9-11.5-120-34.8-175.6m-151.1 438C704 845.8 611 884 512 884h-1.7c-60.3-.3-120.2-15.3-173.1-43.5l-8.4-4.5H188V695.2l-4.5-8.4C155.3 633.9 140.3 574 140 513.7c-.4-99.7 37.7-193.3 107.6-263.8c69.8-70.5 163.1-109.5 262.8-109.9h1.7c50 0 98.5 9.7 144.2 28.9c44.6 18.7 84.6 45.6 119 80c34.3 34.3 61.3 74.4 80 119c19.4 46.2 29.1 95.2 28.9 145.8c-.6 99.6-39.7 192.9-110.1 262.7"
                />
              </svg>
            </div>
            <h3 className="text-blue-800 font-semibold">Discutez avec nous</h3>
            <p className="mt-2 text-gray-700">
              Nous attendons de vous aider chaque jour, du lundi au vendredi, de
              9h à 17h HNE.
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center mt-8 space-x-20">
          <div className="bg-gray-100 rounded-lg shadow-md w-2/6 p-8">
            <h3 className="text-3xl font-semibold text-blue-800 mb-4">
              Comment pouvons-nous vous aider ?
            </h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg mb-3 hover:bg-gray-200"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg mb-3 hover:bg-gray-200"
              />
              <input
                type="tel"
                placeholder="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg mb-3 hover:bg-gray-200"
              />
              <input
                type="text"
                placeholder="your subjet"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg mb-3 hover:bg-gray-200"
              />
              <textarea
                placeholder="Votre message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg mb-3 hover:bg-gray-200"
              ></textarea>

              {error && <p className="text-red-500 mb-3">{error}</p>}

              <button
                type="submit"
                className="w-full max-w-[500px] bg-blue-800 text-white p-2 rounded-lg hover:bg-blue-900 text-center flex justify-center"
              >
                Envoyer
              </button>
            </form>
          </div>
          <div className="w-1/3">
            <img
              src={contact_img}
              alt="Image de contact"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NousJoindre;
