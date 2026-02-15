import React from "react";
import { FaPhone } from "react-icons/fa";
import bector from "../assets/images/bector.png";
import mal from "../assets/images/mal.png"
import mdi from "../assets/images/mdi.png"
import materiel from "../assets/images/materiel.png"
import rectangle from "../assets/images/rectangle.png";

const Calendrier = () => {
  return (
    <div className="flex justify-center items-center p-50 space-x-20 ml-16 min-h-screen-[200px] bg-blue-50 ">
      <div className="bg-blue-500 text-white p-12 rounded-xl w-72 shadow-lg mt-20 relative  
  before:absolute before:top-0 before:left-0 before:w-46 before:h-[16px] before:bg-black  before:rounded-tl-xl    
  after:absolute after:top-0 after:right-0 after:w-28 after:h-[16px] after:bg-gray-500 after:rounded-tr-xl">
        <h2 className="text-lg font-bold">#127777489-DL-NY</h2>
        <div className="flex space-x-2 my-2">
          <button className="bg-black text-white px-3 py-1 rounded hover:bg-gray-700">En Livraison</button>
          <button className="bg-black text-white px-3 py-1 rounded hover:bg-gray-700">Colis</button>
        </div>
        <div className="border-t-1 border-dashed border-gray-300 pt-1  ml-[-10px] ">
        <div className="relative pt-2 mt-[-2px]">
  <div className="absolute left-1  top-0 bottom-1 border-l-2 border-dashed border-gray-300 z-10"></div>
  <div className="relative z-28">
    <Step label="Lieu de départ du colis" location="SAN FRANCISCO, CALIFORNIA" borderColor="border-blue-300" />
    <Step label="Escale 1" location="NEW YORK CITY, NEW YORK" borderColor="border-blue-300" />
    <Step label="Lieu de Destination du Colis" location="NEW YORK CITY, NEW YORK" borderColor="border-blue-300" />
    <Step label="Livré" borderColor="border-white" bgColor="bg-blue-500" />
  </div>
</div>
      </div>
      </div>
      <div className=" grid grid-cols-2 gap-10  mt-20   ">
      <div className="relative bg-gray-100 shadow-md rounded-lg p-4 text-center w-32 h-28">
  <img
    src={mal}
    alt="mal"
    className="absolute top-0 right-0 w-5 h-3 m-2 "
  />
  <h2 className="text-2xl font-bold">
    101 <span className="text-sm">Kg</span>
  </h2>
  <p className="text-gray-500 text-sm">Poids</p>
</div>
<div className="relative  bg-gray-100 shadow-md rounded-lg p-4 text-center w-32">
  <img
    src={mdi}
    alt="mdi"
    className="absolute top-0 right-0 w-3 h-3 m-2"
  />
  <h2 className="text-2xl font-bold">
    123 <span className="text-sm">In³</span>
  </h2>
  <p className="text-gray-500 text-sm ">Volume</p>
</div>

<div className="relative  bg-gray-100 shadow-md rounded-lg p-4 text-center w-32">
  <img
    src={bector}
    alt="bector"
    className="absolute top-0 right-0 w-3 h-3 m-2"
  />
  <h2 className="text-2xl font-bold">
    51 <span className="text-sm">Km</span>
  </h2>
  <p className="text-gray-500 text-sm">Distance Estimée</p>
</div>

<div className="relative bg-gray-100 shadow-md rounded-lg p-4 text-center w-32">
  <img
    src={materiel}
    alt="materiel"
    className="absolute top-0 right-0 w-3 h-3 m-2"
  />
  <h2 className="text-2xl font-bold">
    90<span className="text-sm">Mins</span>
  </h2>
  <p className="text-gray-500 text-sm">Temps Estimé</p>
</div>

<div className="relative bg-gray-100 shadow-md rounded-lg p-4 text-center w-32">
  <img
    src={bector}
    alt="bector"
    className="absolute top-0 right-0 w-3 h-3 m-2"
  />
  <h2 className="text-2xl font-bold">
    90 <span className="text-sm">Mins</span>
  </h2>
  <p className="text-gray-500 text-sm">Temps Estimé</p>
</div>

<div className="relative  bg-gray-100 shadow-md rounded-lg p-4 text-center w-32 h-28">
  <img
    src={materiel}
    alt="materiel"
    className="absolute top-0 right-0 w-3 h-3 m-2"
  />
  <h2 className="text-2xl font-bold">
    90 <span className="text-sm">Mins</span>
  </h2>
  <p className="text-gray-500 text-sm">Temps Restant</p>
</div>    
      </div>
           <div>
           <div className="flex items-center space-x-3">
    <img src={rectangle} alt="rectangle" className="rounded-full w-12 h-12" />
    <div>
      <p className="font-semibold">Driver</p>
      <p className="text-gray-600 text-sm">ID: 222-11-33</p>
      <p className="text-blue-700 font-semibold">Matthew Perry</p>
    </div>
  </div>

  
 <div>
 <div className="">
   <p className="text-gray-500 text-sm mr-30 "><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M18.27 6c1.01 2.17.78 4.73-.33 6.81c-.94 1.69-2.29 3.12-3.44 4.69c-.5.7-1 1.45-1.37 2.26c-.13.27-.22.55-.32.83s-.19.56-.28.84c-.09.26-.2.57-.53.57c-.39 0-.5-.44-.58-.74c-.24-.73-.48-1.43-.85-2.1c-.42-.79-.95-1.52-1.49-2.23zM9.12 8.42l-3.3 3.92c.61 1.29 1.52 2.39 2.39 3.49c.21.25.42.51.62.78L13 11.67l-.04.01c-1.46.5-3.08-.24-3.66-1.68c-.08-.17-.14-.37-.18-.57a3 3 0 0 1 0-1zm-2.54-3.8l-.01.01c-1.62 2.05-1.9 4.9-.93 7.31L9.63 7.2l-.05-.05zm7.64-2.26L11 6.17l.04-.01c1.34-.46 2.84.12 3.52 1.34c.15.28.27.58.31.88c.06.38.08.65.01 1.02v.01l3.2-3.8a7 7 0 0 0-3.85-3.24zM9.89 6.89l3.91-4.65l-.04-.01C13.18 2.08 12.59 2 12 2c-1.97 0-3.83.85-5.15 2.31l-.02.01z"></path></svg> Adresse</p>
   <p>Houston Lane, Lon, 9 227, 12:30PM, 31 Jan </p>
    <p className="text-gray-500 text-sm mr-30"><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M7.25 6.258V6.5a.75.75 0 0 0 1.5 0v-.25h6.5v.25a.75.75 0 0 0 1.5 0v-.242q.166.006.302.017c.288.023.425.065.515.111c.236.12.427.311.547.547c.046.09.088.227.111.514c.024.296.025.68.025 1.253v.55H5.75V8.7c0-.572 0-.957.025-1.253c.023-.287.065-.424.111-.514a1.25 1.25 0 0 1 .547-.547c.09-.046.227-.088.514-.111a6 6 0 0 1 .303-.017M10.5 7a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5z" clipRule="evenodd" opacity={0.5}></path><path fill="currentColor" d="M8.5 14a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5m0 3.5a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5m4.75-4.75a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0M12 17.5a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5m4.75-4.75a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0"></path><path fill="currentColor" fillRule="evenodd" d="M8 3.25a.75.75 0 0 1 .75.75v.75h6.5V4a.75.75 0 0 1 1.5 0v.758q.228.006.425.022c.38.03.736.098 1.073.27a2.75 2.75 0 0 1 1.202 1.202c.172.337.24.693.27 1.073c.03.365.03.81.03 1.345v7.66c0 .535 0 .98-.03 1.345c-.03.38-.098.736-.27 1.073a2.75 2.75 0 0 1-1.201 1.202c-.338.172-.694.24-1.074.27c-.365.03-.81.03-1.344.03H8.17c-.535 0-.98 0-1.345-.03c-.38-.03-.736-.098-1.073-.27a2.75 2.75 0 0 1-1.202-1.2c-.172-.338-.24-.694-.27-1.074c-.03-.365-.03-.81-.03-1.344V8.67c0-.535 0-.98.03-1.345c.03-.38.098-.736.27-1.073A2.75 2.75 0 0 1 5.752 5.05c.337-.172.693-.24 1.073-.27q.197-.016.425-.022V4A.75.75 0 0 1 8 3.25M7.25 6.5v-.242a6 6 0 0 0-.303.017c-.287.023-.424.065-.514.111a1.25 1.25 0 0 0-.547.547c-.046.09-.088.227-.111.514c-.024.296-.025.68-.025 1.253v.55h12.5V8.7c0-.572 0-.957-.025-1.253c-.023-.287-.065-.424-.111-.514a1.25 1.25 0 0 0-.547-.547c-.09-.046-.227-.088-.515-.111a6 6 0 0 0-.302-.017V6.5a.75.75 0 0 1-1.5 0v-.25h-6.5v.25a.75.75 0 0 1-1.5 0m11 3.75H5.75v6.05c0 .572 0 .957.025 1.252c.023.288.065.425.111.515c.12.236.311.427.547.547c.09.046.227.088.514.111c.296.024.68.025 1.253.025h7.6c.572 0 .957 0 1.252-.025c.288-.023.425-.065.515-.111a1.25 1.25 0 0 0 .547-.547c.046-.09.088-.227.111-.515c.024-.295.025-.68.025-1.252z" clipRule="evenodd"></path></svg> Delivery</p>
    <p></p>
  </div>
</div>
 </div>
      </div>
  
  );
};


const Step = ({ label, location, borderColor, bgColor = "bg-white" }) => {
  return (
    <div className="mb-4">
      <div className="flex items-center">
        <span className={`w-3 h-3 ${bgColor} border-2 ${borderColor} rounded-full`}></span>
        <span className="ml-2 text-sm font-semibold">{label}</span>
      </div>
      {location && <p className="text-xs text-gray-200 ml-6">{location}</p>}
    </div>
  );
};


const InfoCard = ({ value, unit, label }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center w-32">
      <h2 className="text-2xl font-bold">{value} <span className="text-sm">{unit}</span></h2>
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  );
};

export default Calendrier;