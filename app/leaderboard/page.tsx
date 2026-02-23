import LeaderboardTable from '@/components/LeaderboardTable';
import leaderboard from '@/data/leaderboard.json';

export default function LeaderboardPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-bg-secondary border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-orbitron text-4xl font-bold mb-2">Global Leaderboard</h1>
          <p className="text-text-secondary">Track the top players across all tournaments</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-bg-card rounded-2xl border border-border-color overflow-hidden">
            <LeaderboardTable data={leaderboard} />
          </div>
        </div>
      </section>
    </>
  );
}
