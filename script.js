// Dummy Data
    const tournaments = [
      { id: 1, title: "BGMI Pro League Season 5", game: "bgmi", status: "live", prize: "₹5,00,000", slots: "48/50", date: "Jan 27, 2026", time: "8:00 PM" },
      { id: 2, title: "Free Fire Champions Cup", game: "freefire", status: "upcoming", prize: "₹2,50,000", slots: "32/50", date: "Jan 28, 2026", time: "6:00 PM" },
      { id: 3, title: "BGMI Rookie Championship", game: "bgmi", status: "upcoming", prize: "₹50,000", slots: "45/100", date: "Jan 29, 2026", time: "7:00 PM" },
      { id: 4, title: "Free Fire Weekly Showdown", game: "freefire", status: "live", prize: "₹1,00,000", slots: "50/50", date: "Jan 27, 2026", time: "9:00 PM" },
      { id: 5, title: "BGMI Squad Wars", game: "bgmi", status: "upcoming", prize: "₹3,00,000", slots: "20/50", date: "Jan 30, 2026", time: "8:30 PM" },
      { id: 6, title: "Free Fire Solo Royale", game: "freefire", status: "completed", prize: "₹75,000", slots: "100/100", date: "Jan 25, 2026", time: "7:00 PM" },
    ];

    const teams = [
      { id: 1, name: "Team SouL", tag: "@teamsoul", logo: "TS", wins: 245, losses: 55, earnings: "$125,000", members: ["SC", "MO", "RO", "VK"] },
      { id: 2, name: "GodLike Esports", tag: "@godlike", logo: "GL", wins: 220, losses: 80, earnings: "$98,500", members: ["JO", "CL", "GI", "NY"] },
      { id: 3, name: "Team XSpark", tag: "@xspark", logo: "XS", wins: 198, losses: 72, earnings: "$87,200", members: ["SC", "SP", "SI", "MA"] },
      { id: 4, name: "Orange Rock", tag: "@orangerock", logo: "OR", wins: 185, losses: 85, earnings: "$76,800", members: ["MI", "AK", "GH", "OW"] },
      { id: 5, name: "TSM Entity", tag: "@tsmentity", logo: "TE", wins: 175, losses: 95, earnings: "$68,400", members: ["JO", "NE", "CL", "ZG"] },
      { id: 6, name: "Fnatic India", tag: "@fnaticindia", logo: "FN", wins: 168, losses: 92, earnings: "$62,100", members: ["OW", "RO", "TA", "AS"] },
    ];

    // Players data - to be populated from backend
    let playersData = [];

    const leaderboardData = [
      { rank: 1, name: "SouLMortal", avatar: "SM", team: "Team SouL", matches: 342, kills: 1245, points: 28450 },
      { rank: 2, name: "Jonathan", avatar: "JO", team: "GodLike Esports", matches: 328, kills: 1180, points: 26820 },
      { rank: 3, name: "ScoutOP", avatar: "SC", team: "Team XSpark", matches: 315, kills: 1120, points: 25100 },
      { rank: 4, name: "Mavi", avatar: "MV", team: "Orange Rock", matches: 298, kills: 1050, points: 23680 },
      { rank: 5, name: "Neyoo", avatar: "NY", team: "GodLike Esports", matches: 285, kills: 998, points: 22450 },
      { rank: 6, name: "Zgod", avatar: "ZG", team: "TSM Entity", matches: 276, kills: 945, points: 21200 },
      { rank: 7, name: "ClutchGod", avatar: "CG", team: "GodLike Esports", matches: 268, kills: 920, points: 20100 },
      { rank: 8, name: "Owais", avatar: "OW", team: "Fnatic India", matches: 255, kills: 885, points: 19250 },
      { rank: 9, name: "Ronak", avatar: "RN", team: "Team SouL", matches: 248, kills: 862, points: 18600 },
      { rank: 10, name: "Viper", avatar: "VP", team: "Team SouL", matches: 240, kills: 840, points: 17950 },
    ];

    // State
    let isLoggedIn = false;
    let currentPage = 'landing';

    // Navigation
    function navigate(page) {
      document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
      document.getElementById(`page-${page}`).classList.remove('hidden');
      
      // Update nav active state
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-links a[onclick*="${page}"]`);
      if (activeLink) activeLink.classList.add('active');
      
      currentPage = page;
      window.scrollTo(0, 0);

      // Populate dynamic content
      if (page === 'tournaments') renderTournaments('all');
      if (page === 'teams') renderTeams();
      if (page === 'leaderboard') renderLeaderboard();
      if (page === 'findplayers') renderPlayers();
    }

    // Mobile Menu
    function toggleMobileMenu() {
      const menu = document.getElementById('mobile-menu');
      menu.classList.toggle('hidden');
    }

    function closeMobileMenu() {
      document.getElementById('mobile-menu').classList.add('hidden');
    }

    // Auth
    function handleLogin(e) {
      e.preventDefault();
      isLoggedIn = true;
      updateAuthUI();
      navigate('dashboard');
    }

    function handleSignup(e) {
      e.preventDefault();
      isLoggedIn = true;
      updateAuthUI();
      navigate('dashboard');
    }

    function logout() {
      isLoggedIn = false;
      updateAuthUI();
      navigate('landing');
    }

    function updateAuthUI() {
      document.getElementById('nav-auth').classList.toggle('hidden', isLoggedIn);
      document.getElementById('nav-auth-logged').classList.toggle('hidden', !isLoggedIn);
    }

    // Tabs
    function switchTab(btn, tabId) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
      document.getElementById(`tab-${tabId}`).classList.remove('hidden');
    }

    // Render Tournaments
    function renderTournaments(filter) {
      const container = document.getElementById('tournaments-list');
      let filtered = tournaments;
      
      if (filter === 'bgmi') filtered = tournaments.filter(t => t.game === 'bgmi');
      else if (filter === 'freefire') filtered = tournaments.filter(t => t.game === 'freefire');
      else if (filter === 'live') filtered = tournaments.filter(t => t.status === 'live');
      
      container.innerHTML = filtered.map(t => `
        <div class="tournament-card">
          <div class="tournament-banner" style="background: linear-gradient(135deg, ${t.game === 'bgmi' ? '#ff4655, #ff8f6b' : '#00d4aa, #00a8ff'});">
            <span style="font-family: 'Orbitron', sans-serif; font-size: 2rem; font-weight: 900;">${t.game.toUpperCase()}</span>
            <span class="tournament-game-badge">${t.game === 'bgmi' ? 'BGMI' : 'Free Fire'}</span>
            <span class="tournament-status ${t.status}">${t.status === 'live' ? 'LIVE' : t.status === 'upcoming' ? 'UPCOMING' : 'COMPLETED'}</span>
          </div>
          <div class="tournament-info">
            <h3 class="tournament-title">${t.title}</h3>
            <div class="tournament-meta">
              <span class="tournament-meta-item">&#128197; ${t.date}</span>
              <span class="tournament-meta-item">&#128337; ${t.time}</span>
            </div>
            <div class="tournament-prize">
              <span class="prize-pool">${t.prize}</span>
              <span class="tournament-slots">${t.slots} Teams</span>
            </div>
          </div>
        </div>
      `).join('');
    }

    function filterTournaments(btn, filter) {
      document.querySelectorAll('.tournament-filters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTournaments(filter);
    }

    // Render Teams
    function renderTeams() {
      const container = document.getElementById('teams-list');
      container.innerHTML = teams.map(t => `
        <div class="team-card">
          <div class="team-header">
            <div class="team-logo">${t.logo}</div>
            <div>
              <div class="team-name">${t.name}</div>
              <div class="team-tag">${t.tag}</div>
            </div>
          </div>
          <div class="team-stats">
            <div class="team-stat">
              <div class="team-stat-value">${t.wins}</div>
              <div class="team-stat-label">Wins</div>
            </div>
            <div class="team-stat">
              <div class="team-stat-value">${t.losses}</div>
              <div class="team-stat-label">Losses</div>
            </div>
            <div class="team-stat">
              <div class="team-stat-value">${t.earnings}</div>
              <div class="team-stat-label">Earnings</div>
            </div>
          </div>
          <div class="team-members">
            ${t.members.map(m => `<div class="team-member">${m}</div>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // Render Leaderboard
    function renderLeaderboard() {
      const container = document.getElementById('leaderboard-body');
      container.innerHTML = leaderboardData.map(p => `
        <tr>
          <td class="leaderboard-rank ${p.rank === 1 ? 'gold' : p.rank === 2 ? 'silver' : p.rank === 3 ? 'bronze' : ''}">#${p.rank}</td>
          <td>
            <div class="leaderboard-player">
              <div class="leaderboard-avatar">${p.avatar}</div>
              <span class="leaderboard-name">${p.name}</span>
            </div>
          </td>
          <td class="leaderboard-team">${p.team}</td>
          <td>${p.matches}</td>
          <td class="leaderboard-kills">${p.kills}</td>
          <td class="leaderboard-points">${p.points.toLocaleString()}</td>
        </tr>
      `).join('');
    }

    function filterLeaderboard(btn, filter) {
      document.querySelectorAll('#page-leaderboard .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // In a real app, this would fetch different data
      renderLeaderboard();
    }

    // Render Players - Ready for backend integration
    function renderPlayers() {
      const container = document.getElementById('players-list');
      
      // Show empty state - players will be loaded from backend
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: var(--bg-secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <h3 style="font-family: 'Orbitron', sans-serif; font-size: 1.25rem; margin-bottom: 0.75rem; color: var(--text-primary);">No Players Yet</h3>
          <p style="color: var(--text-muted); max-width: 400px; margin: 0 auto 1.5rem;">Player profiles will appear here once connected to the backend. Use the filters above to find players by game, role, or availability.</p>
          <p style="color: var(--text-secondary); font-size: 0.85rem;">Backend integration required</p>
        </div>
      `;
    }

    function filterPlayers() {
      // Will filter from backend data when integrated
      renderPlayers();
    }

    function viewPlayer(id) {
      // Will load specific player profile from backend
      navigate('profile');
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
      updateAuthUI();
    });