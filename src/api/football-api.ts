const baseUrlFootball = "/api";

const headersConfig = {
  "x-apisports-key": import.meta.env.VITE_FOOTBALL_API_KEY,
};

const httpClientOptions = {
  headers: headersConfig,
  method: "GET",
};

export async function fetchCountries() {
  const response = await fetch(
    `${baseUrlFootball}/countries`,
    httpClientOptions,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch countries");
  }
  const data = await response.json();
  return data;
}

export async function fetchLeaguesByCountry(country: string) {
  const response = await fetch(
    `${baseUrlFootball}/leagues?country=${country}`,
    httpClientOptions,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch leagues");
  }
  const data = await response.json();
  return data;
}

export async function fetchTeamsByLeague(leagueId: number, season: number) {
  const response = await fetch(
    `${baseUrlFootball}/teams?league=${leagueId}&season=${season}`,
    httpClientOptions,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch teams");
  }
  const data = await response.json();
  return data;
}

export async function fetchStandingsByLeague(leagueId: number, season: number) {
  const response = await fetch(
    `${baseUrlFootball}/standings?league=${leagueId}&season=${season}`,
    httpClientOptions,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch standings");
  }
  const data = await response.json();
  return data;
}
// export async function fetchFixturesByTeam(teamId: number) {
//   const response = await fetch(
//     `${baseUrlFootball}/fixtures?team=${teamId}`,
//     httpClientOptions
//   );
//   const data = await response.json();
//   return data;
// }

// export async function fetchPlayersByTeam(teamId: number) {
//   const response = await fetch(
//     `${baseUrlFootball}/players?team=${teamId}`,
//     httpClientOptions
//   );
//   const data = await response.json();
//   return data;
// }

// export async function fetchTopScorersByLeague(leagueId: number) {
//   const response = await fetch(
//     `${baseUrlFootball}/topscorers?league=${leagueId}`,
//     httpClientOptions
//   );
//   const data = await response.json();
//   return data;
// }

// export async function fetchFixturesByLeague(leagueId: number) {
//   const response = await fetch(
//     `${baseUrlFootball}/fixtures?league=${leagueId}`,
//     httpClientOptions
//   );
//   const data = await response.json();
//   return data;
// }
