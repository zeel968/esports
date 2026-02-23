interface TournamentCardProps {
  id: number;
  title: string;
  game: string;
  status: 'live' | 'upcoming' | 'completed';
  prize: string;
  slots: string;
  date: string;
  time: string;
}

export default function TournamentCard({
  title,
  game,
  status,
  prize,
  slots,
  date,
  time,
}: TournamentCardProps) {
  const gradients = {
    bgmi: 'from-red-600 to-orange-500',
    freefire: 'from-cyan-500 to-blue-600',
  };

  const statusStyles = {
    live: 'bg-accent-primary',
    upcoming: 'bg-accent-secondary text-bg-primary',
    completed: 'bg-text-muted',
  };

  return (
    <div className="bg-bg-card rounded-2xl overflow-hidden border border-border-color hover:border-accent-primary hover:shadow-lg hover:shadow-accent-primary/20 transition-all hover:-translate-y-1">
      {/* Banner */}
      <div className={`h-40 bg-gradient-to-br ${gradients[game as keyof typeof gradients]} flex items-center justify-center relative overflow-hidden`}>
        <span className="font-orbitron text-4xl font-bold text-white/80">{game.toUpperCase()}</span>
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-5 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        <span className={`absolute top-4 left-4 px-3 py-1 rounded text-xs font-semibold bg-black/50 text-white`}>
          {game === 'bgmi' ? 'BGMI' : 'Free Fire'}
        </span>
        <span className={`absolute top-4 right-4 px-3 py-1 rounded text-xs font-semibold ${statusStyles[status]}`}>
          {status === 'live' ? 'LIVE' : status === 'upcoming' ? 'UPCOMING' : 'COMPLETED'}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-orbitron font-semibold text-lg mb-3 text-text-primary line-clamp-2">
          {title}
        </h3>
        
        <div className="flex flex-wrap gap-4 mb-4 text-text-secondary text-sm">
          <div className="flex items-center gap-1">
            <span>📅</span>
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🕐</span>
            <span>{time}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border-color pt-4 flex items-center justify-between">
          <span className="font-orbitron font-bold text-accent-tertiary text-lg">
            {prize}
          </span>
          <span className="text-text-secondary text-sm">
            {slots} Teams
          </span>
        </div>
      </div>
    </div>
  );
}
