const ForecastList = ({ forecast }) => {
  if (!forecast.length) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-6">
      {forecast.map((day, index) => (
        <div
          key={index}
          className="bg-[#f5f5f5] shadow-sm py-5 px-5 rounded-lg text-center text-black"
        >
          <p>{day.date}</p>
          <img
            src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
            alt=""
            className="mx-auto"
          />
          <p>{day.temp}°C</p>
          <p className="capitalize">{day.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default ForecastList;
