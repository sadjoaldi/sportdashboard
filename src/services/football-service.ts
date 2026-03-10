import {
  fetchCountries,
  fetchLeaguesByCountry,
  fetchStandingsByLeague,
  fetchTeamsByLeague,
} from "../api/football-api";

export async function getCountries() {
  const data = await fetchCountries();
  return data.response;
}

export async function getLeaguesByCountry(country: string) {
  const data = await fetchLeaguesByCountry(country);
  return data.response;
}

export async function getTeamsByLeague(leagueId: number, season: number) {
  const data = await fetchTeamsByLeague(leagueId, season);
  return data.response;
}

export async function getStandingsByLeague(leagueId: number, season: number) {
  const data = await fetchStandingsByLeague(leagueId, season);
  return data.response;
}
