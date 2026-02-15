import React from 'react';

function ContactCard({icon, title, text}) {
    return (
        <>
        <div className="bg-white p-4 rounded-lg shadow-md w-1/3 flex flex-col items-center text-center">
      {icon && <span className="text-3xl">{icon}</span>}
      <h3 className="text-lg font-semibold text-blue-700 mt-2">{title}</h3>
      <p className="text-gray-600 mt-2">{text}</p>
    </div>
        </>
    );
}

export default ContactCard;