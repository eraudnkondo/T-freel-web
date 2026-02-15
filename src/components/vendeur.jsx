import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'; // Ajout de l'import pour CartesianGrid
import Card from "../components/card";
import Button from "../components/button";
import arrow from "../assets/images/arrow.png"

const data = [
  { name: "W", value: 40 },
  { name: "T", value: 80 },
  { name: "M", value: 30 },
  { name: "S", value: 100 },
  { name: "F", value: 60 },
  { name: "T", value: 90 },
  { name: "W", value: 130 },
  { name: "T", value: 150 },
  { name: "T", value: 150 },
  { name: "S", value: 150 },
];

const stats = [
  {
    label: "Nombre de Colis total",
    value: "35%",
    color: "text-black-600",
    dashArray: "75,100",
  },
  {
    label: "Nombre de Colis livré",
    value: "137",
    color: "text-green-600",
    dashArray: "25, 100",
  },
  {
    label: "Nombre de Colis en Cours",
    value: "75",
    color: "text-blue-600",
    dashArray: "90, 100,",
  },
];

const Vendeur = () => {
  const colis = [
    { id: "02385845686", location: "Paris, Montreal", time: "06:00", date: "3 Août 2024" },
    { id: "515658954213", location: "Paris, Montreal", time: "08:00", date: "3 Août 2024" },
    { id: "515658954213", location: "Paris, Montreal", time: "08:00", date: "3 Août 2024" },
  ];
  const [selectedRange, setSelectedRange] = useState("Week");
  

  return (
    <div className="max-h-screen overflow-clip ">
      <h2 className="text-2 text-gray-500 ml-10 pt-10">Hello Ghazi, Welcome back 👋</h2>
      <h1 className="text-2xl font-bold mt-1 ml-10">Tableau de bord</h1>
      <div className="grid grid-cols-3 gap-x-58 mt-18 ml-50 me-50 ">
  {stats.map((stat, index) => (
    <div
      key={index}
      className="bg-white rounded-1 shadow-md p-2 flex justify-between items-center  w-full "
    >
      <div className="text-left"> 
        <div className="text-gray-500 text-sm w-24 text-center break-words">{stat.label}</div>

        <div className="text-1xl font-bold mt-1 ml-8">{stat.value}</div>
      </div>

      <div className="relative w-80 h-20  ml-12  "> 
        <svg
          className="absolute inset-0 w-24 h-full mt-1 self-end transform rotate-[-40deg]"
          viewBox="0 0 30 36" >
        
          <path
            className="text-gray-200 stroke-current"
            strokeWidth="1"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className={`${stat.color} stroke-current`}
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={stat.dashArray}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
          />
        </svg>
         <ArrowUpRight 
        className="absolute text-gray-400 w-10 h-20 mb-8 "
        style={{
          top: "50%", 
          left: "50%", 
          transform: "translate(-50%, -50%) rotate(-10deg)" 
        }}
      />
      </div>
    </div>
  ))}
</div>

      <div className="flex gap-15 mt-4 p-10">
        <Card className="p-6 w-1/2 h-[350px]">
          <div className="flex items-center space-x-4">
          <Link to="">
      <img className="w-4 h-4   hover:bg-gray-200" src={arrow} alt="arrow" />
    </Link>
            <h3 className="text-lg font-semibold ">Colis Livré</h3>
            <div className="flex justify-end space-x-2 border border-gray-300 ml-99">
              {["Week", "Month", "Year"].map((range) => (
                <button
                  key={range}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    selectedRange === range ? "bg-blue-600 text-white" : " text-black"
                  }`}
                  onClick={() => setSelectedRange(range)}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data}>
              <XAxis dataKey="name" orientation="bottom" tick={true} axisLine={false} tickLine={false} />
              <YAxis tick={true} axisLine={false} orientation="right" tickLine={false} />
              <CartesianGrid stroke="none" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2}  />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <div className="min-h-screen w-1/2 h-[500px]">
          <h2 className="text-xl mb-2">Colis en Cours</h2>
          <div className="flex justify-end mb-2">
            <button className="mr-2 hover:bg-gray-100">&#x2039;</button>
            <button className="hover:bg-gray-100 ">&#x203A;</button>
          </div>
          <div className="space-y-2">
            {colis.map((colisItem, index) => (
              <div key={index} className="flex justify-between items-center p-4 rounded-lg shadow">
                <div>
                  <p className="text-lg font-semibold">{colisItem.id}</p>
                  <p className="text-gray-500">{colisItem.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500">{colisItem.time} / {colisItem.date}</p>
                  <button className="bg-blue-500 text-white px-2 py-1 rounded-full hover:bg-blue-700">En cours</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vendeur;