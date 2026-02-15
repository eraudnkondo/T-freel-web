import React, { useState } from "react";
import { Link } from "react-router-dom";
import blanc2 from "../assets/images/blanc2.png";
import fg from "../assets/images/fg.png";
import vecto from "../assets/images/vecto.png";
import image1 from "../assets/images/image1.png";
import image2 from "../assets/images/image2.png";
import image3 from "../assets/images/image3.png";
import image4 from "../assets/images/image4.png";
import image5 from "../assets/images/image5.png";
import image6 from "../assets/images/image6.png";
import image7 from "../assets/images/image7.png";
import image8 from "../assets/images/image8.png";

function AppBar6() {
  const [isHovered, setIsHovered] = useState(false);
  return (
        <nav className="bg-blue-800 text-white px-2 py-4 flex items-center justify-between">
          <div className="flex ml-20">
            <img className="h-8 -mt-2 w-auto" src={blanc2} alt="blanc2" />
          </div>
          <div className="flex space-x-10 relative">
            <a href="seller" className="hover:underline">Tableau de Bord</a>
            <a href="seller3" className="hover:underline">Colis</a>
            <a href="#" className="hover:underline">Aide</a>
            <div className="absolute bottom-[-26px] right-[35%] w-[16%]">
              <div className="border-t-8 border-white"></div>
            </div>
          </div>
          <div className="flex items-center space-x-25">
            <div className="h-10 w-[2px] bg-white ml-16 me-2"></div>
            <img src={fg} alt="User Avatar" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold -ml-20">Behzad Pashaei</p>
              <p className="text-sm text-gray-200 -ml-20">UI & UX Designer</p>
            </div>
            <div>
              <button className="text-white hover:text-gray-300 -ml-20" onClick={() => setIsHovered(!isHovered)}>
                <Link to="">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24">
                    <g fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 19v-9a6 6 0 0 1 6-6v0a6 6 0 0 1 6 6v9M6 19h12M6 19H4m14 0h2m-9 3h2"></path>
                      <circle cx={12} cy={3} r={1}></circle>
                    </g>
                  </svg>
                </Link>
              </button>
            </div>
            <div>
              <button className="text-white hover:text-gray-300 -ml-35 -mr-30">
                <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M5 5h7V3H3v18h9v-2H5z"></path>
                  <path fill="currentColor" d="m21 12l-4-4v3H9v2h8v3z"></path>
                </svg>
              </button>
            </div>
          </div>
    {/* Ajout d'un fond semi-transparent derrière la notification pour améliorer la lisib
          {isHovered && (
            <div className="fixed top-0 left-0 w-full h-full bg-gray-900 opacity-50 z-10" />  
          )}
    
          {/* Affichage de la notification */}
          {isHovered && (
            <div className="fixed top-19 left-[1200px]  bg-white text-gray-950 p-8 shadow-2xl overflow-y-auto max-h-[90vh]   ">
              <div className="flex items-center mb-2">
                <Link to="">
                  <img className="w-2 h-2 mr-40 hover:bg-gray-300" src={vecto} alt="Notification Icon" />
                </Link>
                <h2 className="text-xl font-medium">Notifications</h2>
              </div>
              <div className="">
                {[ 
                  { img: image1, title: "Thursday’s Feast Awaits!", text: "Your Exotic Veggie Platter is on the menu. Get excited!", date: "2 days ago" },
                  { img: image2, title: "Meal Kit En Route!", text: "Today’s the day. Your culinary adventure is almost here!", date: "9 days ago" },
                  { img: image3, title: "Tomorrow’s Treats!", text: "Last chance to add a little extra to your Tuesday delivery.", date: "4 days ago" },
                  { img: image4, title: "Order Tweaked!", text: "Added Gourmet Cheese to your kit. Next week just got tastier!", date: "4 days ago" },
                  { img: image5, title: "Fresh Flavors Unveiled!", text: "New menu items are in! What will you try?", date: "1 week ago" },
                  { img: image6, title: "Taste Satisfaction?", text: "Tell us how the Veggie Platter did on the flavor front!", date: "1 week ago" },
                  { img: image7, title: "Weekend Bonus!", text: "Get 10% off on a surprise side for your next order. Yum!", date: "1 week ago" },
                  { img: image8, title: "Delivery Day!", text: "Your meal kit, now with extra...", date: "2 weeks ago" }
                ].map((item, index) => (
                  <div key={index} className="p-6 hover:bg-gray-100 rounded-lg transition duration-200 cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <img className="w-10 h-10 mr-3 rounded-full" src={item.img} alt={item.title} />
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                      </div>
                      <p className="text-sm text-gray-400">{item.date}</p>
                    </div>
                    <p className="text-base text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>
      );
}

export default AppBar6;