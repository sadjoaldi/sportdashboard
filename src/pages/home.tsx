import { Outlet } from "react-router-dom";
import "../styles/home.css";
import Countries from "./countries";

export default function Home() {
  return (
    <div className="home-layout">
      <div className="sidebar">
        <Countries />
      </div>
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}
