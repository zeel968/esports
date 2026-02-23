'use client';

import { useState, useMemo } from 'react';
import TournamentCard from '@/components/TournamentCard';
import tournaments from '@/data/tournaments.json';

export default function TournamentsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return tournaments;
    if (activeFilter === 'bgmi') return tournaments.filter(t => t.game === 'bgmi');
    if (activeFilter === 'freefire') return tournaments.filter(t => t.game === 'freefire');
    if (activeFilter === 'live') return tournaments.filter(t => t.status === 'live');
    if (activeFilter === 'upcoming') return tournaments.filter(t => t.status === 'upcoming');
    return tournaments;
  }, [activeFilter]);

  return (
    <>
      {/* Page Header */}
      <section className="bg-bg-secondary border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-orbitron text-4xl font-bold mb-2">Tournaments</h1>
          <p className="text-text-secondary">Compete in thrilling tournaments and claim your glory</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { id: 'all', label: 'All Tournaments' },
              { id: 'bgmi', label: 'BGMI' },
              { id: 'freefire', label: 'Free Fire' },
              { id: 'live', label: 'Live' },
              { id: 'upcoming', label: 'Upcoming' },
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full font-semibold transition-all text-sm ${
                  activeFilter === filter.id
                    ? 'bg-accent-primary text-white'
                    : 'bg-bg-card border border-border-color text-text-secondary hover:border-accent-primary'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Tournament Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(tournament => (
              <TournamentCard key={tournament.id} {...tournament} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-text-muted text-lg">No tournaments found for this filter</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
