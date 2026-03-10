import "../styles/standings.css";
import type { StandingsTableProps } from "../type";

export default function StandingsTable({ standings }: StandingsTableProps) {
  return (
    <div className="standings-container">
      <table className="standings-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Équipe</th>
            <th>MJ</th>
            <th>V</th>
            <th>N</th>
            <th>D</th>
            <th>BP</th>
            <th>BC</th>
            <th>Diff</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((standing) => (
            <tr key={standing.team.id}>
              <td className="rank">{standing.rank}</td>
              <td className="team">
                <img
                  src={standing.team.logo}
                  alt={standing.team.name}
                  className="team-logo"
                />
                <span>{standing.team.name}</span>
              </td>
              <td>{standing.all.played}</td>
              <td>{standing.all.win}</td>
              <td>{standing.all.draw}</td>
              <td>{standing.all.lose}</td>
              <td>{standing.all.goals.for}</td>
              <td>{standing.all.goals.against}</td>
              <td
                className={
                  standing.goalsDiff > 0
                    ? "positive"
                    : standing.goalsDiff < 0
                      ? "negative"
                      : ""
                }
              >
                {standing.goalsDiff > 0 ? "+" : ""}
                {standing.goalsDiff}
              </td>
              <td className="points">{standing.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
