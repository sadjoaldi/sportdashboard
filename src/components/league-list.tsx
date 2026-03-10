import { useNavigate } from "react-router-dom";
import "../styles/league-list.css";
import type { LeagueListProps } from "../type";

export default function LeagueList({ leagues }: LeagueListProps) {
  const navigate = useNavigate();

  const handleLeagueClick = (leagueId: number) => {
    // pour trouver la saison actuelle ou la plus récente
    const league = leagues.find((l) => l.league.id === leagueId);
    const currentSeason = league?.seasons.find((s) => s.current);
    let season = currentSeason
      ? currentSeason.year
      : league?.seasons[league.seasons.length - 1]?.year;

    // Si la saison est 2025 ou plus récente, utiliser 2024 par défaut
    if (season && season >= 2025) {
      season = 2024;
    }

    navigate(`leagues/${leagueId}/standings?season=${season}`);
  };

  return (
    <div className="league-list">
      <ul>
        {leagues.map((item) => (
          <li
            key={item.league.id}
            onClick={() => handleLeagueClick(item.league.id)}
          >
            <img src={item.league.logo} alt={item.league.name} />
            <span>{item.league.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
