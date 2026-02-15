
const Card = ({ children, className }) => {
    return <div className={`bg-gray-50 shadow-lg p-4 rounded-lg ${className}`}>{children}</div>;
  };
  
  export default Card;
  