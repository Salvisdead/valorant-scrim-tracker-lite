export function calculateBasicStats(matches) {
  const totalMatches = matches.length;
  const wins = matches.filter((match) => match.result === "win").length;
  const losses = matches.filter((match) => match.result === "loss").length;

  const winRate =
    totalMatches === 0 ? 0 : Math.round((wins / totalMatches) * 100);

  return {
    totalMatches,
    wins,
    losses,
    winRate,
  };
}

export function getLastTenResults(matches) {
  return matches.slice(0, 10).map((match) => ({
    id: match.id,
    result: match.result,
    map: match.map,
    score: match.score,
    opponent: match.opponent,
  }));
}

export function calculateMapWinRates(matches) {
  const mapStats = {};

  for (const match of matches) {
    const mapName = match.map;

    if (!mapStats[mapName]) {
      mapStats[mapName] = {
        map: mapName,
        total: 0,
        wins: 0,
        losses: 0,
        winRate: 0,
      };
    }

    mapStats[mapName].total += 1;

    if (match.result === "win") {
      mapStats[mapName].wins += 1;
    } else if (match.result === "loss") {
      mapStats[mapName].losses += 1;
    }
  }

  return Object.values(mapStats)
    .map((item) => ({
      ...item,
      winRate: item.total === 0 ? 0 : Math.round((item.wins / item.total) * 100),
    }))
    .sort((a, b) => b.total - a.total);
}