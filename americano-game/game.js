const COLORS = ["red", "blue", "black", "yellow"];
const COLOR_TR = {
  red: "Kırmızı",
  blue: "Mavi",
  black: "Siyah",
  yellow: "Sarı"
};

const MISSIONS = [
  {
    title: "1 üçlü küt",
    description: "Aynı sayıdan ve farklı renklerden oluşan 1 adet 3'lü küt aç.",
    requiredSets: [{ length: 3, count: 1 }],
    requiredRuns: []
  },
  {
    title: "1 üçlü seri",
    description: "Aynı renkten ardışık 3 sayıdan oluşan 1 adet seri aç.",
    requiredSets: [],
    requiredRuns: [{ length: 3, count: 1 }]
  },
  {
    title: "1 üçlü küt + 1 üçlü seri",
    description: "1 adet 3'lü küt ve 1 adet 3'lü seri aç.",
    requiredSets: [{ length: 3, count: 1 }],
    requiredRuns: [{ length: 3, count: 1 }]
  },
  {
    title: "2 üçlü küt",
    description: "2 farklı 3'lü küt aç.",
    requiredSets: [{ length: 3, count: 2 }],
    requiredRuns: []
  },
  {
    title: "2 üçlü seri",
    description: "2 farklı 3'lü seri aç.",
    requiredSets: [],
    requiredRuns: [{ length: 3, count: 2 }]
  },
  {
    title: "1 dörtlü küt",
    description: "Aynı sayıdan ve dört farklı renkten oluşan 1 adet 4'lü küt aç.",
    requiredSets: [{ length: 4, count: 1 }],
    requiredRuns: []
  },
  {
    title: "1 dörtlü seri",
    description: "Aynı renkten ardışık 4 sayıdan oluşan 1 adet seri aç.",
    requiredSets: [],
    requiredRuns: [{ length: 4, count: 1 }]
  },
  {
    title: "1 dörtlü küt + 1 dörtlü seri",
    description: "1 adet 4'lü küt ve 1 adet 4'lü seri aç.",
    requiredSets: [{ length: 4, count: 1 }],
    requiredRuns: [{ length: 4, count: 1 }]
  },
  {
    title: "2 dörtlü küt",
    description: "2 farklı 4'lü küt aç.",
    requiredSets: [{ length: 4, count: 2 }],
    requiredRuns: []
  },
  {
    title: "2 dörtlü seri",
    description: "2 farklı 4'lü seri aç.",
    requiredSets: [],
    requiredRuns: [{ length: 4, count: 2 }]
  },
  {
    title: "5'li seri",
    description: "Aynı renkten ardışık 5 sayıdan oluşan 1 adet seri aç.",
    requiredSets: [],
    requiredRuns: [{ length: 5, count: 1 }]
  },
  {
    title: "Elden bit",
    description: "Önceden açmadan, elindeki grupları tamamlayıp tek hamlede bitmeye çalış.",
    requiredSets: [],
    requiredRuns: [],
    mustFinishFromHand: true
  }
];

let game = null;
let selectedTileId = null;
let hasHumanDrawnThisTurn = false;

const els = {
  newGameBtn: document.getElementById("newGameBtn"),
  drawBtn: document.getElementById("drawBtn"),
  takeDiscardBtn: document.getElementById("takeDiscardBtn"),
  sortBtn: document.getElementById("sortBtn"),
  checkMissionBtn: document.getElementById("checkMissionBtn"),
  discardBtn: document.getElementById("discardBtn"),
  clearLogBtn: document.getElementById("clearLogBtn"),
  hand: document.getElementById("hand"),
  topDiscardHolder: document.getElementById("topDiscardHolder"),
  drawCount: document.getElementById("drawCount"),
  currentTurn: document.getElementById("currentTurn"),
  selectedInfo: document.getElementById("selectedInfo"),
  gameLog: document.getElementById("gameLog"),
  humanTileCount: document.getElementById("humanTileCount"),
  bot1Count: document.getElementById("bot1Count"),
  bot2Count: document.getElementById("bot2Count"),
  bot3Count: document.getElementById("bot3Count"),
  humanOpenState: document.getElementById("humanOpenState"),
  bot1OpenState: document.getElementById("bot1OpenState"),
  bot2OpenState: document.getElementById("bot2OpenState"),
  bot3OpenState: document.getElementById("bot3OpenState"),
  missionTitle: document.getElementById("missionTitle"),
  missionDescription: document.getElementById("missionDescription"),
  roundNumber: document.getElementById("roundNumber")
};

function createTiles() {
  const tiles = [];
  let id = 1;
  for (const color of COLORS) {
    for (let number = 1; number <= 13; number++) {
      tiles.push({ id: id++, color, number, isJoker: false });
      tiles.push({ id: id++, color, number, isJoker: false });
    }
  }
  tiles.push({ id: id++, color: "joker", number: 0, isJoker: true });
  tiles.push({ id: id++, color: "joker", number: 0, isJoker: true });
  return tiles;
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }
  return copy;
}

function addLog(message) {
  if (!game) return;
  game.log.push(message);
}

function tileText(tile) {
  if (!tile) return "Boş";
  if (tile.isJoker) return "Joker";
  return `${COLOR_TR[tile.color]} ${tile.number}`;
}

function newGame() {
  const deck = shuffle(createTiles());

  const players = [
    { name: "Sen", hand: [], opened: false },
    { name: "Rakip 1", hand: [], opened: false },
    { name: "Rakip 2", hand: [], opened: false },
    { name: "Rakip 3", hand: [], opened: false }
  ];

  for (let i = 0; i < 14; i++) {
    for (let p = 0; p < players.length; p++) {
      players[p].hand.push(deck.pop());
    }
  }

  players[0].hand.push(deck.pop());

  game = {
    players,
    drawPile: deck,
    discardPile: [],
    currentPlayerIndex: 0,
    currentRound: 1,
    currentMission: MISSIONS[0],
    log: []
  };

  selectedTileId = null;
  hasHumanDrawnThisTurn = true;
  addLog("Yeni oyun başladı. Sen 15 taşla başlıyorsun.");
  addLog("İlk olarak bir taş atarak oyunu başlat.");
  sortHand(game.players[0].hand);
  render();
}

function sortHand(hand) {
  hand.sort((a, b) => {
    if (a.isJoker && !b.isJoker) return 1;
    if (!a.isJoker && b.isJoker) return -1;
    if (a.color !== b.color) return COLORS.indexOf(a.color) - COLORS.indexOf(b.color);
    return a.number - b.number;
  });
}

function createTileElement(tile, clickable = false) {
  const div = document.createElement("div");
  div.className = `tile ${tile.isJoker ? "joker" : tile.color}`;
  if (selectedTileId === tile.id) div.classList.add("selected");
  div.innerHTML = tile.isJoker ? "★<small>JOKER</small>" : `${tile.number}<small>${COLOR_TR[tile.color]}</small>`;

  if (clickable) {
    div.addEventListener("click", () => {
      selectedTileId = selectedTileId === tile.id ? null : tile.id;
      render();
    });
  }

  return div;
}

function renderDiscard() {
  els.topDiscardHolder.innerHTML = "";
  const top = game.discardPile[game.discardPile.length - 1];
  if (!top) {
    const empty = document.createElement("div");
    empty.className = "tile empty-tile";
    empty.textContent = "Boş";
    els.topDiscardHolder.appendChild(empty);
  } else {
    els.topDiscardHolder.appendChild(createTileElement(top, false));
  }
}

function render() {
  if (!game) return;

  els.roundNumber.textContent = game.currentRound;
  els.missionTitle.textContent = game.currentMission.title;
  els.missionDescription.textContent = game.currentMission.description;
  els.drawCount.textContent = game.drawPile.length;
  els.currentTurn.textContent = game.currentPlayerIndex === 0 ? "Sen" : game.players[game.currentPlayerIndex].name;

  const selectedTile = game.players[0].hand.find(tile => tile.id === selectedTileId);
  els.selectedInfo.textContent = selectedTile ? tileText(selectedTile) : "Yok";

  renderDiscard();

  els.hand.innerHTML = "";
  game.players[0].hand.forEach(tile => {
    els.hand.appendChild(createTileElement(tile, true));
  });

  els.humanTileCount.textContent = `${game.players[0].hand.length} taş`;
  els.bot1Count.textContent = `${game.players[1].hand.length} taş`;
  els.bot2Count.textContent = `${game.players[2].hand.length} taş`;
  els.bot3Count.textContent = `${game.players[3].hand.length} taş`;

  els.humanOpenState.textContent = game.players[0].opened ? "Açıldı" : "Açılmadı";
  els.bot1OpenState.textContent = game.players[1].opened ? "Açıldı" : "Açılmadı";
  els.bot2OpenState.textContent = game.players[2].opened ? "Açıldı" : "Açılmadı";
  els.bot3OpenState.textContent = game.players[3].opened ? "Açıldı" : "Açılmadı";

  els.gameLog.innerHTML = game.log.slice(-10).join("<br>");
  els.discardBtn.disabled = !selectedTileId;
  els.drawBtn.disabled = hasHumanDrawnThisTurn || game.drawPile.length === 0;
  els.takeDiscardBtn.disabled = hasHumanDrawnThisTurn || game.discardPile.length === 0;
}

function drawTile(playerIndex) {
  if (!game || game.drawPile.length === 0) return null;
  const tile = game.drawPile.pop();
  game.players[playerIndex].hand.push(tile);
  return tile;
}

function takeDiscard(playerIndex) {
  if (!game || game.discardPile.length === 0) return null;
  const tile = game.discardPile.pop();
  game.players[playerIndex].hand.push(tile);
  return tile;
}

function humanDraw() {
  const tile = drawTile(0);
  if (tile) {
    addLog(`Desteden taş çektin.`);
    hasHumanDrawnThisTurn = true;
    sortHand(game.players[0].hand);
    render();
  }
}

function humanTakeDiscard() {
  const tile = takeDiscard(0);
  if (tile) {
    addLog(`Açık taşı aldın: ${tileText(tile)}.`);
    hasHumanDrawnThisTurn = true;
    sortHand(game.players[0].hand);
    render();
  }
}

function humanDiscardSelected() {
  if (!game || !selectedTileId) return;
  const hand = game.players[0].hand;
  const index = hand.findIndex(tile => tile.id === selectedTileId);
  if (index === -1) return;

  const [discarded] = hand.splice(index, 1);
  game.discardPile.push(discarded);
  addLog(`Taş attın: ${tileText(discarded)}.`);

  selectedTileId = null;
  hasHumanDrawnThisTurn = false;
  game.currentPlayerIndex = 1;
  render();

  setTimeout(playBots, 350);
}

function chooseBotDiscard(hand) {
  let bestIndex = 0;
  let bestScore = Infinity;

  for (let i = 0; i < hand.length; i++) {
    const tile = hand[i];
    if (tile.isJoker) continue;

    let usefulness = 0;
    for (const other of hand) {
      if (other.id === tile.id || other.isJoker) continue;
      if (other.number === tile.number && other.color !== tile.color) usefulness += 2;
      if (other.color === tile.color && Math.abs(other.number - tile.number) <= 2) usefulness += 2;
    }

    if (usefulness < bestScore) {
      bestScore = usefulness;
      bestIndex = i;
    }
  }
  return bestIndex;
}

function maybeBotOpen(botIndex) {
  const bot = game.players[botIndex];
  const mission = game.currentMission;
  if (mission.mustFinishFromHand) return false;

  let enoughSets = true;
  let enoughRuns = true;

  for (const req of mission.requiredSets) {
    if (countPossibleSets(bot.hand, req.length) < req.count) enoughSets = false;
  }
  for (const req of mission.requiredRuns) {
    if (countPossibleRuns(bot.hand, req.length) < req.count) enoughRuns = false;
  }

  if (enoughSets && enoughRuns) {
    bot.opened = true;
    addLog(`${bot.name} görevini tamamlayabilecek bir el oluşturdu.`);
    return true;
  }
  return false;
}

function playBots() {
  for (let p = 1; p < 4; p++) {
    game.currentPlayerIndex = p;

    if (game.drawPile.length === 0) {
      addLog("Kapalı deste bitti. Yeni oyun başlatabilirsin.");
      break;
    }

    const bot = game.players[p];
    const drawn = drawTile(p);
    if (drawn) sortHand(bot.hand);

    maybeBotOpen(p);

    const discardIndex = chooseBotDiscard(bot.hand);
    const [discarded] = bot.hand.splice(discardIndex, 1);
    game.discardPile.push(discarded);

    addLog(`${bot.name} taş çekti ve bir taş attı.`);
  }

  game.currentPlayerIndex = 0;
  addLog("Sıra sende. Desteden çek veya açık taşı al.");
  hasHumanDrawnThisTurn = false;
  render();
}

function isSet(tiles, requiredLength) {
  const nonJokers = tiles.filter(tile => !tile.isJoker);
  const jokers = tiles.length - nonJokers.length;

  if (tiles.length < requiredLength) return false;
  if (nonJokers.length === 0) return true;

  const number = nonJokers[0].number;
  if (!nonJokers.every(tile => tile.number === number)) return false;

  const colors = nonJokers.map(tile => tile.color);
  if (new Set(colors).size !== colors.length) return false;

  return nonJokers.length + jokers >= requiredLength;
}

function isRun(tiles, requiredLength) {
  const nonJokers = tiles.filter(tile => !tile.isJoker);
  const jokers = tiles.length - nonJokers.length;

  if (tiles.length < requiredLength) return false;
  if (nonJokers.length === 0) return true;

  const color = nonJokers[0].color;
  if (!nonJokers.every(tile => tile.color === color)) return false;

  const numbers = nonJokers.map(tile => tile.number).sort((a, b) => a - b);
  if (new Set(numbers).size !== numbers.length) return false;

  let gaps = 0;
  for (let i = 1; i < numbers.length; i++) {
    gaps += numbers[i] - numbers[i - 1] - 1;
  }

  return gaps <= jokers && nonJokers.length + jokers >= requiredLength;
}

function combinations(array, size) {
  const result = [];

  function backtrack(start, combo) {
    if (combo.length === size) {
      result.push([...combo]);
      return;
    }

    for (let i = start; i < array.length; i++) {
      combo.push(array[i]);
      backtrack(i + 1, combo);
      combo.pop();
    }
  }

  backtrack(0, []);
  return result;
}

function countPossibleSets(hand, length) {
  return combinations(hand, length).filter(combo => isSet(combo, length)).length;
}

function countPossibleRuns(hand, length) {
  return combinations(hand, length).filter(combo => isRun(combo, length)).length;
}

function checkMission() {
  if (!game) return;
  const hand = game.players[0].hand;
  const mission = game.currentMission;

  if (mission.mustFinishFromHand) {
    addLog("Bu el 'elden bit' görevi. Bu başlangıç sürümünde yalnızca hatırlatma gösteriliyor.");
    render();
    return;
  }

  let passed = true;
  const messages = [];

  for (const req of mission.requiredSets) {
    const count = countPossibleSets(hand, req.length);
    messages.push(`${req.length}'lü küt: ${count}/${req.count}`);
    if (count < req.count) passed = false;
  }

  for (const req of mission.requiredRuns) {
    const count = countPossibleRuns(hand, req.length);
    messages.push(`${req.length}'lü seri: ${count}/${req.count}`);
    if (count < req.count) passed = false;
  }

  if (passed) {
    game.players[0].opened = true;
    addLog(`Görev uygun görünüyor. ${messages.join(", ")}.`);
  } else {
    addLog(`Görev henüz hazır değil. ${messages.join(", ")}.`);
  }

  render();
}

function clearLog() {
  if (!game) return;
  game.log = ["Kayıt alanı temizlendi."];
  render();
}

els.newGameBtn.addEventListener("click", newGame);
els.drawBtn.addEventListener("click", humanDraw);
els.takeDiscardBtn.addEventListener("click", humanTakeDiscard);
els.sortBtn.addEventListener("click", () => {
  if (!game) return;
  sortHand(game.players[0].hand);
  addLog("Elin sıralandı.");
  render();
});
els.checkMissionBtn.addEventListener("click", checkMission);
els.discardBtn.addEventListener("click", humanDiscardSelected);
els.clearLogBtn.addEventListener("click", clearLog);

newGame();
