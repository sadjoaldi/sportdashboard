import { useParams, useSearchParams } from "react-router-dom";
import Loader from "../components/loader";
import StandingsTable from "../components/standings-table";
import useFetch from "../hooks/use-fetch";
import { getStandingsByLeague } from "../services/football-service";
import "../styles/standings.css";
import type { StandingsResponse } from "../type";

export default function Standings() {
  const { leagueId } = useParams<{ leagueId: string }>();
  const [searchParams] = useSearchParams();
  const season = searchParams.get("season");

  const {
    data: standingsData,
    loading,
    error,
  } = useFetch<StandingsResponse[]>(
    () => getStandingsByLeague(Number(leagueId), Number(season)),
    [leagueId, season],
  );

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  const standings = standingsData?.[0];

  return (
    <div className="standings-page">
      {standings ? (
        <>
          <div className="standings-header">
            <img
              src={standings.league.logo}
              alt={standings.league.name}
              className="league-logo"
            />
            <div className="league-info">
              <h2>{standings.league.name}</h2>
              <p>
                {standings.league.country} - Saison {standings.league.season}
              </p>
            </div>
          </div>

          {standings.league.standings.map((group, index) => (
            <div key={index} className="standings-group">
              {standings.league.standings.length > 1 && (
                <h3>Groupe {String.fromCharCode(65 + index)}</h3>
              )}
              <StandingsTable standings={group} />
            </div>
          ))}
        </>
      ) : (
        <p>Aucun classement disponible pour cette ligue.</p>
      )}
    </div>
  );
}
