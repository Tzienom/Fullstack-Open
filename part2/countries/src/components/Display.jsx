const Display = ({ country, countryWeather }) => {
  const weatherIcon = countryWeather?.weather[0].icon;
  console.log(countryWeather);

  return (
    <div>
      <h1>{country.name.common}</h1>
      <span>{country.capital}</span>
      <br />
      <span>{country.area}</span>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((countryLang) => (
          <li key={countryLang}>{countryLang}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={country.name.common} />
      <h2>Weather in {country.capital}</h2>
      <p>Temperature {countryWeather?.main?.temp} Celsius</p>
      <img
        src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`}
        alt={`Weather in ${country.capital}`}
      />
      <p>Wind {countryWeather?.wind?.speed} m/s</p>
    </div>
  );
};

export default Display;
