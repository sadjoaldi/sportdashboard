import { useNavigate } from "react-router-dom";
import "../styles/team-list.css";
import type { TeamListProps } from "../type";

export default function TeamList({ teams }: TeamListProps) {
  const navigate = useNavigate();

  const handleTeamClick = (teamId: number) => {
    navigate(`/teams/${teamId}`);
  };

  return (
    <div className="team-list">
      <ul>
        {teams.map((item) => (
          <li
            key={item.team.id}
            onClick={() => handleTeamClick(item.team.id)}
            style={{ cursor: "pointer" }}
          >
            <img src={item.team.logo} alt={item.team.name} width="30" />
            <span>{item.team.name}</span>
            <span style={{ fontSize: "0.8em", color: "#666" }}>
              ({item.team.country})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
