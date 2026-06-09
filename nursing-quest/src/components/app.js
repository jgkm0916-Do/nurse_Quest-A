// ────────────────────────────────────────────
//  App — 상태 관리, HUD, 탭, 맵 업데이트
// ────────────────────────────────────────────

const STORAGE_KEY = 'nursequest_v1';

let appState = {
  name: '',
  totalXP: 0,
  clearedQuests: [],
  streak: 0,
  bestStreak: 0,
  totalAnswers: 0,
  correctAnswers: 0,
  history: [],
  notes: [],
};

// ── 저장/로드 ──
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try { Object.assign(appState, JSON.parse(raw)); } catch(e) {}
  }
}

// ── 시작 ──
function startApp() {
  const nameInput = document.getElementById('nurseNameInput');
  const name = nameInput.value.trim();
  if (!name) { nameInput.focus(); return; }

  appState.name = name;
  saveState();
  showApp();
}

function showApp() {
  document.getElementById('screen-start').classList.remove('active');
  document.getElementById('screen-app').classList.add('active');
  document.getElementById('hudName').textContent = appState.name + ' 간호사';
  updateHUD();
  updateMap();
  updateProgressTab();
  updateNotesTab();
}

// ── HUD 업데이트 ──
function updateHUD() {
  const xp = appState.totalXP || 0;
  const info = getLevelInfo(xp);
  const next = info.nextXP;

  document.getElementById('hudLevel').textContent = info.level;
  document.getElementById('hudTitle').textContent = info.title;
  document.getElementById('xpBar').style.width = info.pct + '%';
  document.getElementById('xpText').textContent = `${xp} / ${next} XP`;
  document.getElementById('hudStreak').textContent = appState.streak || 0;
  document.getElementById('hudCleared').textContent = (appState.clearedQuests || []).length;
}

// ── 퀘스트 맵 업데이트 ──
function updateMap() {
  const cleared = appState.clearedQuests || [];

  QUESTS.forEach((quest, i) => {
    const node = document.getElementById('qnode-' + quest.id);
    if (!node) return;

    const isCleared = cleared.includes(quest.id);
    // 언락 조건: 첫 퀘스트는 항상, 이후는 이전 것 클리어
    const isUnlocked = quest.id === 0 || cleared.includes(quest.id - 1);

    node.className = 'quest-node ' + (isCleared ? 'cleared' : isUnlocked ? 'unlocked' : 'locked');

    if (isCleared) {
      node.querySelector('.qnode-num').textContent = '✓';
    }

    // 커넥터 빛
    const conn = document.getElementById('conn-' + (quest.id - 1) + '-' + quest.id);
    if (conn && cleared.includes(quest.id - 1)) {
      conn.classList.add('lit');
    }
  });

  // 챕터 1 진행
  const ch1Total = QUESTS.filter(q => q.chapter === 1).length;
  const ch1Done = QUESTS.filter(q => q.chapter === 1 && cleared.includes(q.id)).length;
  const el = document.getElementById('ch1Progress');
  if (el) el.textContent = `${ch1Done} / ${ch1Total}`;
}

// ── 진행 탭 ──
function updateProgressTab() {
  const cleared = (appState.clearedQuests || []).length;
  const total = appState.totalAnswers || 0;
  const correct = appState.correctAnswers || 0;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) + '%' : '—';

  document.getElementById('statTotal').textContent = cleared;
  document.getElementById('statAccuracy').textContent = accuracy;
  document.getElementById('statBestStreak').textContent = appState.bestStreak || 0;
  document.getElementById('statXP').textContent = appState.totalXP || 0;

  const list = document.getElementById('historyList');
  const history = appState.history || [];
  if (!history.length) {
    list.innerHTML = '<p class="history-empty">아직 완료한 퀘스트가 없어요. 첫 퀘스트를 시작해보세요!</p>';
    return;
  }
  list.innerHTML = history.map(h => `
    <div class="history-item">
      <div class="history-icon">🎯</div>
      <div class="history-info">
        <div class="history-name">${h.questTitle}</div>
        <div class="history-meta">${h.date}</div>
      </div>
      <div class="history-xp">+${h.xp} XP</div>
    </div>
  `).join('');
}

// ── 노트 탭 ──
function updateNotesTab() {
  const notes = appState.notes || [];
  const container = document.getElementById('notesList');
  if (!notes.length) {
    container.innerHTML = `
      <div class="note-empty">
        <div class="note-empty-icon">📋</div>
        <p>아직 기록된 노트가 없어요</p>
        <p class="note-empty-sub">퀘스트를 완료하면 핵심 요약이 여기 쌓입니다</p>
      </div>`;
    return;
  }
  container.innerHTML = notes.map(n => `
    <div class="note-card">
      <div class="note-card-title">${n.title}</div>
      <div class="note-card-body">${n.body.replace(/\n/g, '<br>')}</div>
    </div>
  `).join('');
}

// ── 탭 전환 ──
function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');

  if (tab === 'progress') updateProgressTab();
  if (tab === 'notes') updateNotesTab();
}

// ── 레벨업 팝업 ──
function showLevelUp(level) {
  const info = LEVELS.find(l => l.level === level);
  document.getElementById('levelupNum').textContent = level;
  document.getElementById('levelupTitle').textContent = info ? info.title : '';
  const popup = document.getElementById('levelupPopup');
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), 2400);
}

// ── 맵 + HUD 새로고침 (모달 닫힌 후) ──
function refreshMapAndHUD() {
  updateHUD();
  updateMap();
}

// ── 초기화 ──
(function init() {
  loadState();
  if (appState.name) {
    showApp();
  }
})();
