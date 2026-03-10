import { useParams, useSearchParams } from "react-router-dom";
import Loader from "../components/loader";
import TeamList from "../components/team-list";
import useFetch from "../hooks/use-fetch";
import { getTeamsByLeague } from "../services/football-service";
import "../styles/teams.css";
import type { Team } from "../type";

export default function Teams() {
  const { leagueId } = useParams<{ leagueId: string }>();
  const [searchParams] = useSearchParams();
  const season = searchParams.get("season");

  const {
    data: teams,
    loading,
    error,
  } = useFetch<Team[]>(
    () => getTeamsByLeague(Number(leagueId), Number(season)),
    [leagueId, season],
  );

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <div className="teams-column">
      <h2>Teams - Season {season}</h2>
      {teams && teams.length > 0 ? (
        <TeamList teams={teams} />
      ) : (
        <p>No teams found for this league.</p>
      )}
    </div>
  );
}
