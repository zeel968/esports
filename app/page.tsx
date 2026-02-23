import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-70px)] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-primary" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl -z-10" />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto text-center fade-in">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-accent-primary/10 border border-accent-primary/30">
            <div className="w-2 h-2 bg-accent-primary rounded-full animate-pulse" />
            <span className="text-accent-primary font-medium text-sm">Season 5 Now Live</span>
          </div>

          <h1 className="font-orbitron text-5xl sm:text-6xl font-black mb-6 leading-tight">
            Compete. <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">Conquer.</span> Dominate.
          </h1>

          <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
            Join the ultimate esports battleground for BGMI and Free Fire. Compete in tournaments, build your team, and rise to glory.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/tournaments"
              className="px-8 py-3 rounded-lg font-semibold bg-accent-primary text-white hover:bg-accent-primary/80 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Browse Tournaments
            </Link>
            <button className="px-8 py-3 rounded-lg font-semibold border border-border-color text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all">
              Create Account
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="font-orbitron text-3xl font-bold text-accent-primary mb-2">50K+</div>
              <p className="text-text-secondary text-sm">Active Players</p>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-3xl font-bold text-accent-primary mb-2">1,200+</div>
              <p className="text-text-secondary text-sm">Tournaments</p>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-3xl font-bold text-accent-primary mb-2">$2M+</div>
              <p className="text-text-secondary text-sm">Prize Pool</p>
            </div>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section className="py-20 bg-bg-secondary border-y border-border-color">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-4xl font-bold mb-4">Choose Your Game</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Compete in tournaments for the most popular mobile battle royale games
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* BGMI Card */}
            <Link href="/tournaments?game=bgmi">
              <div className="bg-bg-card rounded-2xl overflow-hidden border border-border-color hover:border-accent-primary hover:shadow-lg hover:shadow-accent-primary/20 transition-all cursor-pointer hover:-translate-y-2">
                <div className="h-48 bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center relative">
                  <span className="font-orbitron text-5xl font-bold text-white/80">BGMI</span>
                </div>
                <div className="p-6">
                  <h3 className="font-orbitron text-2xl font-bold mb-3">Battlegrounds Mobile India</h3>
                  <p className="text-text-secondary mb-6">
                    India's most popular battle royale game. Compete in solo, duo, or squad tournaments.
                  </p>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-accent-secondary">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                      <span className="text-text-secondary text-sm">28K Players</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-accent-secondary">
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      </svg>
                      <span className="text-text-secondary text-sm">450 Tournaments</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Free Fire Card */}
            <Link href="/tournaments?game=freefire">
              <div className="bg-bg-card rounded-2xl overflow-hidden border border-border-color hover:border-accent-secondary hover:shadow-lg hover:shadow-accent-secondary/20 transition-all cursor-pointer hover:-translate-y-2">
                <div className="h-48 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center relative">
                  <span className="font-orbitron text-5xl font-bold text-white/80">FF</span>
                </div>
                <div className="p-6">
                  <h3 className="font-orbitron text-2xl font-bold mb-3">Free Fire</h3>
                  <p className="text-text-secondary mb-6">
                    Fast-paced battle royale action. Quick matches, intense gameplay, massive rewards.
                  </p>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-accent-secondary">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                      <span className="text-text-secondary text-sm">22K Players</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-accent-secondary">
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      </svg>
                      <span className="text-text-secondary text-sm">380 Tournaments</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-4xl font-bold mb-4">Why Battle Arena?</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              The most trusted platform for competitive mobile gaming
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '⚡', title: 'Instant Matchmaking', desc: 'Get matched with players of similar skill level within seconds. No waiting, just gaming.' },
              { icon: '💰', title: 'Secure Payments', desc: 'Fast withdrawals and secure transactions. Your winnings are always safe with us.' },
              { icon: '🏆', title: 'Daily Tournaments', desc: 'Compete in hundreds of tournaments daily with prize pools ranging from free to premium.' },
              { icon: '👥', title: 'Team Management', desc: 'Create and manage your esports team. Recruit players and compete together.' },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-bg-card p-8 rounded-2xl border border-border-color hover:border-accent-secondary transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-xl flex items-center justify-center text-2xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
