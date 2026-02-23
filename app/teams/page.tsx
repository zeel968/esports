import TeamCard from '@/components/TeamCard';
import teams from '@/data/teams.json';

export default function TeamsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-bg-secondary border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-orbitron text-4xl font-bold mb-2">Teams</h1>
          <p className="text-text-secondary">Explore the best esports teams competing on Battle Arena</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map(team => (
              <TeamCard key={team.id} {...team} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
