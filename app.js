const games = [
  {title:'Minecraft', subtitle:'Creative survival', mark:'MINECRAFT', icon:'▦', category:'Sandbox', color:'linear-gradient(145deg,#5c9f4d,#1e5b38 54%,#15352f)', description:'Build, explore, and create your own world block by block.', tags:['Adventure','Creative','Sandbox']},
  {title:'Rocket League', subtitle:'Arcade sports', mark:'ROCKET\nLEAGUE', icon:'✦', category:'Sports', color:'linear-gradient(145deg,#1599bd,#14539d 57%,#172747)', description:'High-speed car soccer where every match is a highlight reel.', tags:['Sports','Multiplayer','Action']},
  {title:'Roblox', subtitle:'Millions of experiences', mark:'ROBLOX', icon:'⬡', category:'Platform', color:'linear-gradient(145deg,#d6403c,#a52232 58%,#591a2d)', description:'Discover and play experiences created by a global community.', tags:['Social','Creative','Platform']},
  {title:'Forza Horizon 6', subtitle:'Coming soon · details unconfirmed', mark:'HORIZON\n6', icon:'◉', category:'Racing', color:'linear-gradient(145deg,#db7c32,#8b314b 58%,#392748)', badge:'UPCOMING', description:'A requested title in this launcher concept. Release timing and platform availability may change; check official Forza channels for confirmed details.', tags:['Racing','Upcoming','Availability unconfirmed']},
  {title:'Forza Horizon 5', subtitle:'Open-world racing', mark:'HORIZON\n5', icon:'◉', category:'Racing', color:'linear-gradient(145deg,#23a9a1,#177177 50%,#16334b)', description:'Explore the vibrant landscapes of Mexico in an open-world festival of racing.', tags:['Racing','Open world','Xbox']},
  {title:'NBA 2K27', subtitle:'Requested title · availability unconfirmed', mark:'2K27', icon:'🏀', category:'Sports', color:'linear-gradient(145deg,#df6336,#a93837 56%,#441e35)', badge:'UNCONFIRMED', description:'A requested title. Release and availability details have not been verified. Check official NBA 2K listings for current information.', tags:['Basketball','Availability unconfirmed']},
  {title:'NBA 2K26', subtitle:'Basketball simulation', mark:'NBA 2K26', icon:'🏀', category:'Sports', color:'linear-gradient(145deg,#ba5b28,#6f292f 60%,#322039)', description:'Take the court in a basketball simulation from the NBA 2K series.', tags:['Basketball','Sports','Xbox']},
  {title:'Rooftops & Alleys', subtitle:'The Parkour Game', mark:'ROOFTOPS\n& ALLEYS', icon:'↗', category:'Action', color:'linear-gradient(145deg,#d4b756,#ad7538 52%,#4a5341)', description:'Flow through rooftop playgrounds with parkour movement and freestyle tricks.', tags:['Parkour','Action','Indie']},
  {title:'Wobbly Life', subtitle:'Open-world sandbox', mark:'WOBBLY\nLIFE', icon:'☻', category:'Adventure', color:'linear-gradient(145deg,#f2bd41,#eb7736 57%,#a43d42)', description:'A playful physics-based sandbox full of jobs, secrets, and silly adventures.', tags:['Co-op','Sandbox','Family']},
  {title:'Totally Reliable Delivery Service', subtitle:'Delivery mayhem', mark:'TOTALLY\nRELIABLE', icon:'▣', category:'Comedy', color:'linear-gradient(145deg,#e8a44a,#a95c43 57%,#49384a)', description:'Team up for hilariously unpredictable deliveries in a wobbly physics world.', tags:['Co-op','Comedy','Physics']},
  {title:'Human: Fall Flat', subtitle:'Physics-based puzzler', mark:'HUMAN\nFALL FLAT', icon:'◌', category:'Puzzle', color:'linear-gradient(145deg,#59bfd0,#467aa7 58%,#303f63)', description:'Solve playful physics puzzles with a customizable, delightfully floppy human.', tags:['Puzzle','Co-op','Physics']},
  {title:'Fortnite', subtitle:'Battle royale & more', mark:'FORTNITE', icon:'✦', category:'Action', color:'linear-gradient(145deg,#39b7b2,#3866a8 58%,#44365d)', description:'Drop in for Battle Royale, or explore the many experiences across Fortnite.', tags:['Action','Multiplayer','Free-to-play']},
  {title:'Goat Simulator 3', subtitle:'Goat-based mayhem', mark:'GOAT\nSIMULATOR 3', icon:'♞', category:'Comedy', color:'linear-gradient(145deg,#92ad47,#41734c 56%,#284438)', description:'Cause absurd open-world chaos as a goat, solo or with friends.', tags:['Comedy','Sandbox','Co-op']},
  {title:'Goat Simulator Remastered', subtitle:'The original, remastered', mark:'GOAT\nREMASTERED', icon:'♞', category:'Comedy', color:'linear-gradient(145deg,#a5bd48,#59864a 56%,#31513b)', description:'Return to the original goat-powered sandbox chaos in a remastered edition.', tags:['Comedy','Sandbox','Remastered']},
  {title:'Sonic Racing: CrossWorlds', subtitle:'Racing across worlds', mark:'SONIC\nRACING', icon:'💨', category:'Racing', color:'linear-gradient(145deg,#32a9e2,#184eaa 54%,#27294d)', description:'Race with Sonic and friends across dynamic tracks and worlds.', tags:['Racing','Arcade','Multiplayer']},
  {title:'NBA 2K25', subtitle:'Basketball simulation', mark:'NBA 2K25', icon:'🏀', category:'Sports', color:'linear-gradient(145deg,#c34b31,#772d38 58%,#35253e)', description:'Build your basketball legacy and take on competition on the court.', tags:['Basketball','Sports','Xbox']},
  {title:'Supermarket Simulator', subtitle:'Manage your own store', mark:'SUPERMARKET\nSIMULATOR', icon:'▤', category:'Simulation', color:'linear-gradient(145deg,#65b98a,#328277 54%,#234d5c)', description:'Stock shelves, set prices, and grow a neighborhood supermarket.', tags:['Simulation','Management','Indie']}
];

const grid = document.getElementById('gameGrid');
const search = document.getElementById('gameSearch');
const emptyState = document.getElementById('emptyState');
const dialog = document.getElementById('gameDialog');
const toast = document.getElementById('toast');
let activeFilter = 'all';
let favorites = new Set(JSON.parse(localStorage.getItem('launcher-favorites') || '[]'));
let toastTimer;

function renderGames() {
  const query = search.value.trim().toLowerCase();
  const visible = games.filter(game => {
    const matchesQuery = `${game.title} ${game.subtitle} ${game.category}`.toLowerCase().includes(query);
    return matchesQuery && (activeFilter !== 'favorites' || favorites.has(game.title));
  });
  grid.innerHTML = visible.map(game => {
    const index = games.indexOf(game);
    const mark = game.mark.replace(/\n/g, '<br>');
    return `<article class="game-card" tabindex="0" role="button" aria-label="View ${escapeHtml(game.title)} details" data-index="${index}">
      <div class="cover" style="--cover:${game.color}">${game.badge ? `<span class="cover-badge">${escapeHtml(game.badge)}</span>` : ''}<span class="cover-glyph" aria-hidden="true">${game.icon}</span><span class="cover-silhouette" aria-hidden="true"></span><span class="cover-mark ${game.title.length > 18 ? 'small' : ''}">${mark}</span></div>
      <div class="game-meta"><div><h3>${escapeHtml(game.title)}</h3><div class="game-subtitle">${escapeHtml(game.subtitle)}</div></div><button class="favorite-button ${favorites.has(game.title) ? 'is-favorite' : ''}" data-favorite="${index}" aria-label="${favorites.has(game.title) ? 'Remove' : 'Add'} ${escapeHtml(game.title)} ${favorites.has(game.title) ? 'from' : 'to'} favorites" aria-pressed="${favorites.has(game.title)}">${favorites.has(game.title) ? '♥' : '♡'}</button></div>
    </article>`;
  }).join('');
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  grid.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', event => { if (!event.target.closest('.favorite-button')) openGame(games[Number(card.dataset.index)]); });
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openGame(games[Number(card.dataset.index)]); } });
  });
  grid.querySelectorAll('.favorite-button').forEach(button => button.addEventListener('click', event => {
    event.stopPropagation();
    const game = games[Number(button.dataset.favorite)];
    favorites.has(game.title) ? favorites.delete(game.title) : favorites.add(game.title);
    localStorage.setItem('launcher-favorites', JSON.stringify([...favorites]));
    renderGames();
  }));
}
function escapeHtml(value) { return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function openGame(game) {
  document.getElementById('dialogArt').style.setProperty('--cover', game.color);
  document.getElementById('dialogIcon').textContent = game.mark.replace(/\n/g, ' ');
  document.getElementById('dialogCategory').textContent = game.category + (game.badge ? `  /  ${game.badge}` : '  /  GAME DETAILS');
  document.getElementById('dialogTitle').textContent = game.title;
  document.getElementById('dialogDescription').textContent = game.description;
  document.getElementById('dialogTags').innerHTML = game.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('');
  dialog.showModal();
}
function notify(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
}

renderGames();
const boot = document.getElementById('bootScreen');
const dashboard = document.getElementById('dashboard');
function finishBoot() {
  if (!dashboard.hidden) return;
  boot.classList.add('leaving');
  dashboard.hidden = false;
  setTimeout(() => boot.remove(), 850);
}
setTimeout(finishBoot, 2450);
document.getElementById('bootSkip').addEventListener('click', finishBoot);
document.addEventListener('keydown', event => {
  if (dashboard.hidden && (event.key === 'Enter' || event.key.toLowerCase() === 'a')) finishBoot();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); finishBoot(); document.getElementById('searchBox').classList.add('search-open'); search.focus(); }
  if (event.key === 'Escape' && dialog.open) dialog.close();
});
search.addEventListener('input', renderGames);
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.getElementById('dialogPlay').addEventListener('click', () => {
  dialog.close();
  notify('This is a launcher preview. Open Xbox Cloud Gaming to check supported games and sign-in requirements.');
  if (window.AndroidHost) window.AndroidHost.openExternal('https://www.xbox.com/play');
  else window.open('https://www.xbox.com/play', '_blank', 'noopener,noreferrer');
});
document.getElementById('profileButton').addEventListener('click', () => document.getElementById('profileDialog').showModal());
document.getElementById('profileClose').addEventListener('click', () => document.getElementById('profileDialog').close());
document.getElementById('profileDone').addEventListener('click', () => document.getElementById('profileDialog').close());
document.getElementById('profileDialog').addEventListener('click', event => { if (event.target.id === 'profileDialog') event.target.close(); });
document.getElementById('heroPlay').addEventListener('click', () => { document.getElementById('librarySection').scrollIntoView({behavior:'smooth'}); search.focus({preventScroll:true}); });
document.getElementById('viewAll').addEventListener('click', () => { activeFilter = 'all'; document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('selected', chip.dataset.filter === 'all')); search.value = ''; renderGames(); });
document.querySelectorAll('.filter-chip').forEach(chip => chip.addEventListener('click', () => {
  activeFilter = chip.dataset.filter;
  document.querySelectorAll('.filter-chip').forEach(item => item.classList.toggle('selected', item === chip));
  document.getElementById('sectionTitle').textContent = activeFilter === 'favorites' ? 'Your favorites' : 'Jump back in';
  renderGames();
}));
document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach(nav => nav.classList.toggle('active', nav === item));
  const view = item.dataset.view;
  if (view === 'cloud') document.getElementById('cloudBanner').scrollIntoView({behavior:'smooth', block:'center'});
  else if (view === 'games') { document.getElementById('librarySection').scrollIntoView({behavior:'smooth'}); }
  else window.scrollTo({top:0,behavior:'smooth'});
}));
document.getElementById('searchToggle').addEventListener('click', () => { finishBoot(); search.focus(); });
