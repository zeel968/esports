'use client';

import { useState, useMemo } from 'react';
import players from '@/data/players.json';

export default function FindPlayersPage() {
  const [gameFilter, setGameFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return players.filter(player => {
      const matchesGame = gameFilter === 'all' || player.game === gameFilter;
      const matchesRole = roleFilter === 'all' || player.role === roleFilter;
      const matchesAvailability = availabilityFilter === 'all' || player.availability === availabilityFilter;
      const matchesSearch = searchQuery === '' || player.name.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesGame && matchesRole && matchesAvailability && matchesSearch;
    });
  }, [gameFilter, roleFilter, availabilityFilter, searchQuery]);

  const uniqueRoles = Array.from(new Set(players.map(p => p.role)));
  const availabilityOptions = Array.from(new Set(players.map(p => p.availability)));

  return (
    <>
      {/* Page Header */}
      <section className="bg-bg-secondary border-b border-border-color py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-orbitron text-4xl font-bold mb-2">Find Players</h1>
          <p className="text-text-secondary">Discover skilled players to join your team</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search players by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-3 bg-bg-card border border-border-color rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Game Filter */}
            <div>
              <label className="block text-text-secondary text-sm font-semibold mb-3">Game</label>
              <select
                value={gameFilter}
                onChange={(e) => setGameFilter(e.target.value)}
                className="w-full px-4 py-2 bg-bg-card border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-primary transition-colors"
              >
                <option value="all">All Games</option>
                <option value="bgmi">BGMI</option>
                <option value="freefire">Free Fire</option>
              </select>
            </div>

            {/* Role Filter */}
            <div>
              <label className="block text-text-secondary text-sm font-semibold mb-3">Role</label>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full px-4 py-2 bg-bg-card border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-primary transition-colors"
              >
                <option value="all">All Roles</option>
                {uniqueRoles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div>
              <label className="block text-text-secondary text-sm font-semibold mb-3">Availability</label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="w-full px-4 py-2 bg-bg-card border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-primary transition-colors"
              >
                <option value="all">All Players</option>
                {availabilityOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Players Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(player => (
              <div
                key={player.id}
                className="bg-bg-card rounded-2xl p-6 border border-border-color hover:border-accent-primary hover:shadow-lg hover:shadow-accent-primary/20 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-full flex items-center justify-center font-semibold text-white">
                      {player.avatar}
                    </div>
                    <div>
                      <h3 className="font-orbitron font-semibold text-text-primary">
                        {player.name}
                      </h3>
                      <p className="text-text-muted text-xs">#{player.rank} Global</p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4 pb-4 border-b border-border-color">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Game:</span>
                    <span className="text-text-primary font-medium">{player.game.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Role:</span>
                    <span className="text-text-primary font-medium">{player.role}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Team:</span>
                    <span className="text-text-primary font-medium text-xs">{player.team}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Status:</span>
                    <span className={`font-medium text-xs ${
                      player.availability === 'Available' ? 'text-accent-secondary' :
                      player.availability === 'Looking for Team' ? 'text-accent-tertiary' :
                      'text-text-muted'
                    }`}>
                      {player.availability}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 text-center text-xs">
                  <div>
                    <div className="font-orbitron font-bold text-accent-secondary">{player.matches}</div>
                    <div className="text-text-muted">Matches</div>
                  </div>
                  <div>
                    <div className="font-orbitron font-bold text-accent-secondary">{player.kills}</div>
                    <div className="text-text-muted">Kills</div>
                  </div>
                  <div>
                    <div className="font-orbitron font-bold text-accent-secondary">{player.points}</div>
                    <div className="text-text-muted">Points</div>
                  </div>
                </div>

                {/* Action */}
                <button className="w-full px-4 py-2 bg-accent-primary text-white rounded-lg font-semibold hover:bg-accent-primary/80 transition-colors text-sm">
                  View Profile
                </button>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-text-muted text-lg">No players match your filters</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
