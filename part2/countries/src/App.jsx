import { useEffect, useState } from "react";
import Display from "./components/Display";
import countryServices from "./services/countryServices";

const App = () => {
  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState([]);
  const [selected, setSelected] = useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (search) {
      countryServices.getAll().then((countries) => setCountries(countries));
    }
  }, [search]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const handleView = (id) => {
    setSelected(id);
  };

  const matches = countries.filter((country) => {
    return country.name.common.toLowerCase().includes(search.toLowerCase());
  });

  const selectedCountry = selected
    ? matches.find(
        (country) =>
          country.name.official.toLowerCase() === selected.toLowerCase(),
      )
    : null;

  const countryToDisplay =
    selectedCountry || matches.length === 1 ? matches[0] : null;

  const capital = countryToDisplay?.capital;
  const countryName = countryToDisplay?.name.common;
  const officialName = countryToDisplay?.name.official;

  const weatherToDisplay = countryToDisplay ? weather : null;

  useEffect(() => {
    if (capital && countryName) {
      countryServices
        .getWeather(capital, countryName)
        .then((countryWeather) => setWeather(countryWeather));
    }
  }, [capital, countryName, officialName]);

  return (
    <div>
      <div>
        find countries <input value={search} onChange={handleSearch} />
      </div>

      {countryToDisplay ? (
        <Display country={countryToDisplay} countryWeather={weatherToDisplay} />
      ) : matches.length > 10 ? (
        "Too many matches, specify another filter"
      ) : (
        matches.map((country) =>
          country.name.common.toLowerCase() === search.toLowerCase() ? (
            <Display country={country} key={country.name.official} />
          ) : (
            <p key={country.name.official}>
              {country.name.common}{" "}
              <button onClick={() => handleView(country.name.official)}>
                show
              </button>
            </p>
          ),
        )
      )}
    </div>
  );
};

export default App;
