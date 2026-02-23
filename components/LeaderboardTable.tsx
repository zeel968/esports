interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  team: string;
  matches: number;
  kills: number;
  points: number;
}

interface LeaderboardTableProps {
  data: LeaderboardEntry[];
}

export default function LeaderboardTable({ data }: LeaderboardTableProps) {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-text-secondary';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border-color">
            <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Rank</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Player</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Team</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Matches</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Kills</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Points</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry) => (
            <tr
              key={entry.rank}
              className="border-b border-border-color hover:bg-bg-card-hover transition-colors"
            >
              <td className={`px-6 py-4 font-orbitron font-bold text-lg w-16 ${getRankColor(entry.rank)}`}>
                #{entry.rank}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center font-semibold text-white text-sm">
                    {entry.avatar}
                  </div>
                  <span className="text-text-primary font-medium">
                    {entry.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 text-text-secondary">
                {entry.team}
              </td>
              <td className="px-6 py-4 text-text-primary">
                {entry.matches}
              </td>
              <td className="px-6 py-4 text-text-primary">
                {entry.kills}
              </td>
              <td className="px-6 py-4 font-orbitron font-bold text-accent-secondary">
                {entry.points.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
