import React from "react";
import { Link } from "react-router-dom";
import vecto from "../assets/images/vecto.png";
import notification from "../components/data/notification"; // Importation correcte des notifications

const Modal = () => {
  return (
    <div className="w-1/3 bg-white p-6 shadow-lg overflow-y-auto max-h-96 border rounded-lg">
      {/* En-tête Notifications */}
      {/* <div className="flex items-center justify-between mb-4">
        <button aria-label="Fermer les notifications">
          <img className="w-6 h-6 hover:bg-gray-200 rounded-full p-1 cursor-pointer" src={vecto} alt="Fermer" />
        </button>
        <h2 className="text-lg font-medium">notifications</h2>
      </div> */}

      {/* Liste des notifications */}
      <div className="space-y-4">
        {notification.map(({ id, img, title, text, date }) => (
          <div key={id} className="p-4 hover:bg-gray-100 rounded-lg transition duration-200 cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <img className="w-8 h-8 mr-3 rounded-full" src={img} alt={title} />
                <h3 className="font-semibold">{title}</h3>
              </div>
              <p className="text-xs text-gray-400">{date}</p>
            </div>
            <p className="text-sm text-gray-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Modal;
