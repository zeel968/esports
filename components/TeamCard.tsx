interface TeamCardProps {
  name: string;
  tag: string;
  logo: string;
  wins: number;
  losses: number;
  earnings: string;
  members: string[];
}

export default function TeamCard({
  name,
  tag,
  logo,
  wins,
  losses,
  earnings,
  members,
}: TeamCardProps) {
  return (
    <div className="bg-bg-card rounded-2xl p-6 border border-border-color hover:border-accent-secondary hover:shadow-lg hover:shadow-accent-secondary/20 transition-all">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-2xl flex items-center justify-center font-orbitron font-bold text-lg">
          {logo}
        </div>
        <div>
          <h3 className="font-orbitron font-semibold text-lg text-text-primary">
            {name}
          </h3>
          <p className="text-text-muted text-sm">
            {tag}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-border-color">
        <div className="text-center">
          <div className="font-orbitron font-bold text-accent-secondary text-lg">
            {wins}
          </div>
          <p className="text-text-muted text-xs mt-1">Wins</p>
        </div>
        <div className="text-center">
          <div className="font-orbitron font-bold text-accent-secondary text-lg">
            {losses}
          </div>
          <p className="text-text-muted text-xs mt-1">Losses</p>
        </div>
        <div className="text-center">
          <div className="font-orbitron font-bold text-accent-secondary text-lg">
            {earnings}
          </div>
          <p className="text-text-muted text-xs mt-1">Earnings</p>
        </div>
      </div>

      {/* Members */}
      <div className="flex gap-1">
        {members.map((member, idx) => (
          <div
            key={idx}
            className="w-9 h-9 rounded-full bg-bg-secondary border-2 border-bg-card flex items-center justify-center font-semibold text-xs text-text-primary hover:border-accent-primary transition-colors"
            title={member}
          >
            {member}
          </div>
        ))}
      </div>
    </div>
  );
}
