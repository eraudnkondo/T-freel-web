
const InfoCard = ({ value, unit, label, icon }) => {
    return (
      <div className="flex justify-between items-center bg-white shadow-lg rounded-xl p-4">
        <div className="flex items-center space-x-3">
          <img src={icon} alt="icon" className="w-6 h-6" />
          <p className="text-sm font-semibold">{label}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">{value}</p>
          <p className="text-xs text-gray-500">{unit}</p>
        </div>
      </div>
    );
  };
  
  export default InfoCard;