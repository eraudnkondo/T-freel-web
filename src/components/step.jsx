const Step = ({ label, location, borderColor, bgColor }) => {
    return (
      <div className={`step ${borderColor} ${bgColor}`}>
        <p>{label}: {location}</p>
      </div>
    );
  };
  
  export default Step;  