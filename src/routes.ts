import { createBrowserRouter, type RouteObject } from "react-router-dom";
import Home from "./pages/home";
import Leagues from "./pages/leagues";
import Standings from "./pages/standings";
import Teams from "./pages/teams";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: Home,
    children: [
      {
        path: "countries/:countryId/leagues",
        Component: Leagues,
        children: [
          {
            path: "leagues/:leagueId/teams",
            Component: Teams,
          },
          {
            path: "leagues/:leagueId/standings",
            Component: Standings,
          },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
