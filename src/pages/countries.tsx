import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/loader";
import SearchBar from "../components/search-bar";
import useFetch from "../hooks/use-fetch";
import { getCountries } from "../services/football-service";
import "../styles/countries.css";
import type { Country } from "../type";

export default function Countries() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const {
    data: countries,
    loading,
    error,
  } = useFetch<Country[]>(getCountries, []);

  const handleCountryClick = (countryName: string) => {
    navigate(`/countries/${encodeURIComponent(countryName)}/leagues`);
  };

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  const filteredCountries = countries?.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <div className="countries-page">
        <h1>Countries</h1>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Rechercher un pays..."
        />
        <ul>
          {filteredCountries?.map((country) => (
            <li
              key={country.name}
              onClick={() => handleCountryClick(country.name)}
            >
              {" "}
              <img src={country.flag} alt={country.name} />
              {country.name}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
