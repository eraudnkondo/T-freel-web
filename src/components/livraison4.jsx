import React from "react";
import { Link } from "react-router-dom";
import vecto from "../assets/images/vecto.png"; 
import image1 from "../assets/images/image1.png"
import image2 from "../assets/images/image2.png"; 
import image3 from "../assets/images/image3.png"; 
import image4 from "../assets/images/image4.png"; 
import image5 from "../assets/images/image4.png"; 
import image6 from "../assets/images/image5.png"; 
import image7 from "../assets/images/image6.png"; 
import image8 from "../assets/images/image8.png"; 



  const Livraison4 = () => {
    const notifications = [ 
      { img: image1, title: "Thursday’s Feast Awaits!", text: "Your Exotic Veggie Platter is on the menu. Get excited!", date: "2 days ago" },
      { img: image2, title: "Meal Kit En Route!", text: "Today’s the day. Your culinary adventure is almost here!", date: "9 days ago" },
      { img: image3, title: "Tomorrow’s Treats!", text: "Last chance to add a little extra to your Tuesday delivery.", date: "4 days ago" },
      { img: image4, title: "Order Tweaked!", text: "Added Gourmet Cheese to your kit. Next week just got tastier!", date: "4 days ago" },
      { img: image5, title: "Fresh Flavors Unveiled!", text: "New menu items are in! What will you try?", date: "1 week ago" },
      { img: image6, title: "Taste Satisfaction?", text: "Tell us how the Veggie Platter did on the flavor front!", date: "1 week ago" },
      { img: image7, title: "Weekend Bonus!", text: "Get 10% off on a surprise side for your next order. Yum!", date: "1 week ago" },
      { img: image8, title: "Delivery Day!", text: "Your meal kit, now with extra...", date: "2 weeks ago" }
    ].reverse(); // 🔄 Inversion du tableau
  
    return (
      <div className="w-1/3 bg-white p-6 shadow-lg overflow-clip max-h-96 border rounded-lg ">
        <div className="flex items-center mb-4">
          <Link to="">
            <img className="w-6 h-6 mr-40 hover:bg-gray-200" src={vecto} alt="Notification Icon" />
          </Link>
          <h2 className="text-lg font-medium">Notifications</h2>
        </div>
        
        <div className="space-y-4">
          {notifications.map((item, index) => (
            <div key={index} className="p-4 hover:bg-gray-100 rounded-lg transition duration-200 cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <img className="w-8 h-8 mr-3 rounded-full" src={item.img} alt={item.title} />
                  <h3 className="font-semibold">{item.title}</h3>
                </div>
                <p className="text-xs text-gray-400">{item.date}</p>
              </div>
              <p className="text-sm text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

export default Livraison4;