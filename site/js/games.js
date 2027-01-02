const games = [
  {
    title: 'Parsec Empires', slug: 'parsec-empires', featured: true,
    tags: ['Strategy', 'Sci-fi', 'Physics', 'Multiplayer', 'AI-assisted'],
    intro: 'A minimalistic 4X RTS game where speed of light matters. A star six light-years away shows you the battle as it was six years ago. Your orders will take another six years to get there. Where do you send your fleet?',
    details: 'Command a fleet from your home star. Capture systems to build ships and set standing orders to keep reinforcements moving while you wait for news. Hunt down the swarm’s nests solo or with a friend, or face each other in a race to capture the other player’s home star.',
    play: 'https://stur86.github.io/parsec-empires/',
    source: 'https://github.com/stur86/parsec-empires'
  },
  {
    title: 'Kill Run', slug: 'kill-run',
    tags: ['Arcade', 'Shooter', 'Sci-fi', 'AI-assisted'],
    intro: 'A fast-paced space runner. Fly through trenches and tunnels, dodge asteroids, and weave through enemy fire.',
    details: 'Pilot your ship through five procedurally generated level types with adjustable difficulty and controller support. Choose a song from your own library to set the soundtrack and the length of the run. Available for Windows and Linux.'
  },
  {
    title: 'Zig-Zag Hero', slug: 'zig-zag-hero',
    tags: ['Arcade', 'Shooter', 'Survivor-like', 'AI-assisted'],
    intro: 'A 1D combo-based survivors-like. Dodge bullets and unleash skills with just two directions.',
    details: 'Your weapon fires automatically. Move left and right to line up shots against enemies and incoming bullets. Chain short and long presses to activate skills. Each combo works facing either way, but you’ll need to wait for the skill to cool down before using it again.',
    extra: 'https://wavedash.com/games/zig-zag-hero'
  },
  {
    title: 'AntiNumbers', slug: 'antinumbers',
    tags: ['Puzzle', 'Physics', 'Numbers', 'No AI'],
    intro: 'Shoot charged particles into a circle and match opposite numbers to make them annihilate.',
    details: 'Opposite charges attract and like charges repel. Pair a +3 with a −3, for example, to clear both and score points. You lose a life if a particle escapes the circle or misses it entirely. Three mistakes end the game.'
  }
]
const cards = document.querySelector('#cards')
const dialog = document.querySelector('dialog')
const search = document.querySelector('[type=search]')
const filter = document.querySelector('#tags')
const selected = () => filter ? Array.from(filter.selectedOptions, option => option.value) : []
const tags = game => game.tags.map(tag => `<span data-value="${tag}">${tag}</span>`).join('')
const cover = game => `<img src="assets/games/${game.slug}.png" alt="">`

function openGame(game) {
  dialog.querySelector('article').innerHTML = `
    ${cover(game)}
    <div><h2 id="title">${game.title}</h2>
    <div class="tags">${tags(game)}</div>
    <p>${game.intro}</p><p>${game.details}</p>
    <div class="social">
    <a class="cta" href="${game.play || `https://lightcone-games.itch.io/${game.slug}`}">${game.play ? 'Play in browser' : 'Play on itch.io'} ↗</a>
    ${game.source ? `<a href="${game.source}">View on GitHub ↗</a>` : ''}
    ${game.extra ? `<a href="${game.extra}">Play on Wavedash ↗</a>` : ''}</div></div>`
  dialog.setAttribute('aria-labelledby','title')
  if (!dialog.open) dialog.showModal()
}

function syncGameFromUrl() {
  const slug = new URL(location.href).searchParams.get('game')
  const game = games.find(game => game.slug === slug)
  if (game) openGame(game)
  else dialog.close()
}

function dismissGame() {
  dialog.close()
  if (history.state?.gameOpenedFromCard) {
    history.back()
  } else {
    const url = new URL(location.href)
    url.searchParams.delete('game')
    history.replaceState(history.state, '', url)
  }
}

document.querySelector('#close').onclick = dismissGame
dialog.addEventListener('cancel', event => {
  event.preventDefault()
  dismissGame()
})
window.addEventListener('popstate', syncGameFromUrl)

function render() {
  const required = selected()
  cards.replaceChildren()
  for (const game of games) {
    const haystack = [game.title, game.intro, ...game.tags].join(' ')
    const normalize = s => s.toLowerCase().replace(/[\s-]/g,'')
    if (search && !normalize(haystack).includes(normalize(search.value))) continue
    if (!required.every(tag => game.tags.includes(tag))) continue
    const card = document.createElement('button')
    if (game.featured) card.classList.add('featured')
    card.innerHTML = `<strong>${game.title}</strong>${cover(game)}
      <span class="tags">${tags(game)}</span><span class="summary">${game.intro}</span>`
    card.onclick = () => {
      const url = new URL(location.href)
      url.searchParams.set('game', game.slug)
      history.pushState({ gameOpenedFromCard: true }, '', url)
      syncGameFromUrl()
    }
    cards.append(card)
  }
  if (!cards.childElementCount) cards.textContent = 'No games match. Try another search or tag.'
}
if (filter) {
  for (const tag of new Set(games.flatMap(game => game.tags))) filter.add(new Option(tag,tag))
  search.oninput = render
  new TomSelect(filter, {
    plugins: ['remove_button'],
    hideSelected: true,
    refreshThrottle: 0,
    highlight: false,
    onItemAdd() {
      this.setTextboxValue("")
      this.refreshOptions(false)
    },
    onChange: render
  })
}
render()
syncGameFromUrl()
