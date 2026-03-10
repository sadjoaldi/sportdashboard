import { Outlet, useParams } from "react-router-dom";
import LeagueList from "../components/league-list";
import Loader from "../components/loader";
import useFetch from "../hooks/use-fetch";
import { getLeaguesByCountry } from "../services/football-service";
import "../styles/leagues.css";
import type { League } from "../type";

export default function Leagues() {
  const { countryId } = useParams<{ countryId: string }>();
  const {
    data: leagues,
    loading,
    error,
  } = useFetch<League[]>(
    () => getLeaguesByCountry(countryId || ""),
    [countryId]
  );

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="leagues-column">
        <h2>Leagues in {countryId}</h2>
        {leagues && leagues.length > 0 ? (
          <LeagueList leagues={leagues} />
        ) : (
          <p>No leagues found for this country.</p>
        )}
      </div>
      <Outlet />
    </>
  );
}
