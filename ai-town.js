// ============================================================
// AI 小镇 — 降级保真版
// 基于 a16z-infra/ai-town 的角色、记忆和对话系统
// 使用原版 gentle-obj.png 贴图 + gentle.js 地图数据
// 3 个角色 + 1 个场景 + 10 条记忆 + 自动剧情
// ============================================================

// ===== 原版地图数据 =====
import { bgtiles, objmap, tilesetpath, tiledim, screenxtiles, screenytiles, tilesetpxw, tilesetpxh } from './gentle-map.js';

// ===== 精灵图帧定义（来自原项目 f1.ts / f3.ts / f4.ts） =====
const SPRITE_FRAMES = {
  f1: { row: 0, col: 0 },
  f3: { row: 0, col: 3 },
  f4: { row: 0, col: 6 },
};

// ===== 3 个角色定义（来自原项目 data/characters.ts） =====
const CHARACTERS = [
  { name: 'Lucky', character: 'f1', identity: 'Lucky is always happy and curious, and he loves cheese.', plan: 'You want to hear all the gossip.', color: '#4CAF50' },
  { name: 'Bob', character: 'f4', identity: 'Bob is always grumpy and he loves trees.', plan: 'You want to avoid people as much as possible.', color: '#8D6E63' },
  { name: 'Alice', character: 'f3', identity: 'Alice is a famous scientist.', plan: 'You want to figure out how the world works.', color: '#9C27B0' },
];

// ===== 10 条预置记忆 =====
const SEED_MEMORIES = {
  Lucky: [
    { description: 'I had a wonderful conversation with Bob about his garden.', importance: 6, time: 'Day 1' },
    { description: 'I found a wheel of cheese near the old oak tree.', importance: 8, time: 'Day 1' },
    { description: 'Alice told me a riddle about the stars.', importance: 7, time: 'Day 2' },
    { description: 'I saw a squirrel today and chased it for 10 minutes.', importance: 5, time: 'Day 2' },
    { description: 'Bob finally smiled when I brought him tomato seeds.', importance: 7, time: 'Day 3' },
    { description: 'I finished reading "A Brief History of Time".', importance: 6, time: 'Day 3' },
    { description: 'Alice and I debated about quantum mechanics.', importance: 8, time: 'Day 4' },
    { description: 'I cooked a cheese dish for everyone.', importance: 6, time: 'Day 4' },
    { description: 'I dreamed about traveling to Mars last night.', importance: 4, time: 'Day 5' },
    { description: 'I told Bob a joke about trees today.', importance: 5, time: 'Day 5' },
  ],
  Bob: [
    { description: 'Lucky wouldn\'t stop talking about cheese again.', importance: 5, time: 'Day 1' },
    { description: 'I planted new tomato seedlings today.', importance: 6, time: 'Day 1' },
    { description: 'Alice asked me about the soil composition.', importance: 7, time: 'Day 2' },
    { description: 'I found a rare moss growing on the old oak.', importance: 7, time: 'Day 2' },
    { description: 'Lucky brought me tomato seeds. It was thoughtful.', importance: 8, time: 'Day 3' },
    { description: 'I pruned the apple tree today.', importance: 6, time: 'Day 3' },
    { description: 'I overheard Alice explaining photosynthesis to Lucky.', importance: 5, time: 'Day 4' },
    { description: 'Lucky\'s cheese dish was actually quite good.', importance: 7, time: 'Day 4' },
    { description: 'A deer visited my garden at dawn.', importance: 6, time: 'Day 5' },
    { description: 'Sometimes I wonder if I should have gone to college.', importance: 8, time: 'Day 5' },
  ],
  Alice: [
    { description: 'I explained my theory about dark matter to Lucky.', importance: 7, time: 'Day 1' },
    { description: 'The stars last night were particularly bright.', importance: 8, time: 'Day 1' },
    { description: 'I told Lucky a riddle he still hasn\'t figured out.', importance: 5, time: 'Day 2' },
    { description: 'Bob\'s garden has surprisingly diverse soil microbiome.', importance: 7, time: 'Day 2' },
    { description: 'I had a breakthrough on my unified field theory today.', importance: 9, time: 'Day 3' },
    { description: 'I tried to explain quantum entanglement to Bob.', importance: 5, time: 'Day 3' },
    { description: 'Lucky and I had a brilliant debate about the multiverse.', importance: 8, time: 'Day 4' },
    { description: 'I observed an unusual light pattern near the forest.', importance: 8, time: 'Day 4' },
    { description: 'I realized my riddle about the horizon was wrong.', importance: 6, time: 'Day 5' },
    { description: 'The universe spoke to me today. It said: "Keep looking."', importance: 9, time: 'Day 5' },
  ],
};

const DIALOGUE_TEMPLATES = {
  Lucky: ['Hey {target}! Guess what? I found the most amazing cheese today!', 'I was reading about black holes last night.', 'Have you seen any squirrels around?', 'Life is too short to be grumpy. Want some cheese?', 'I had the wildest dream about Mars!'],
  Bob: ['...Oh, it\'s you. I was just pruning my trees.', 'Can we make this quick? My tomatoes need watering.', 'Nobody appreciates a well-tended garden these days.', 'Oak trees can live for 200 years. Not that anyone cares.', 'Sometimes I wonder... nah, forget it.'],
  Alice: ['Ah, {target}. I was just observing the light patterns.', 'Tell me: what exists between a thought and a memory?', 'The universe is a riddle wrapped in an equation.', 'I had a breakthrough today. The constants are not constant.', 'Do you see that star? It died a thousand years ago.'],
};

const STORY_EVENTS = [
  '{char1} and {char2} had a heated debate near the old oak tree.',
  '{char1} discovered something unusual by the river and told {char2}.',
  '{char2} shared a meal with {char1} while watching the sunset.',
  '{char1} got lost in thought while {char2} tried to snap them out of it.',
  'A mysterious light appeared in the sky. {char1} and {char2} both saw it.',
  '{char1} helped {char2} with their garden.',
  '{char1} told a terrible joke. {char2} pretended not to hear it.',
  '{char1} and {char2} sat in silence, watching the fireflies.',
];

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class AITown {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;

    // ===== 原版地图参数 =====
    this.tileDim = tiledim || 32;        // 32px per tile
    this.tileSetPxW = tilesetpxw || 1440; // tileset width
    this.tileSetPxH = tilesetpxh || 1024; // tileset height
    this.mapCols = 48;                    // 地图列数
    this.mapRows = 48;                    // 地图行数
    this.bgTiles = bgtiles;              // 背景层
    this.objTiles = objmap;              // 对象层
    this.numTilesX = Math.floor(this.tileSetPxW / this.tileDim); // 45
    this.numTilesY = Math.floor(this.tileSetPxH / this.tileDim); // 32

    this.npcScale = options.npcScale || 1.5;
    this.opacity = options.opacity || 0.5;

    this.npcs = [];
    this.memories = {};
    this.conversations = [];
    this.storyLog = [];
    this.dayCount = 1;
    this.dayStartTime = Date.now();
    this.dayDuration = 60000;
    this.lastStoryTime = Date.now();
    this.storyInterval = 15000;

    this.tilesetImg = null;
    this.spriteImg = null;
    this.rng = mulberry32(options.seed || 42);
    this.running = false;
    this.bubbles = [];
    this.particles = [];

    // 预渲染地图到离屏 canvas（只渲染一次，大幅提升性能）
    this.mapCanvas = null;

    this.init();
  }

  init() {
    // 创建角色 —— 放在地图底部区域
    const bottomY = this.mapRows - 6; // 接近底部
    this.npcs = CHARACTERS.map((char, i) => ({
      ...char,
      x: 8 + i * 12 + this.rng() * 3,
      y: bottomY + this.rng() * 4,
      tx: 8 + i * 12,
      ty: bottomY + this.rng() * 4,
      dir: 'down',
      frame: 0,
      frameTime: 0,
      speed: 0.02 + this.rng() * 0.01,
      state: 'wander',
      stateTimer: 0,
      partner: null,
      talkCooldown: 0,
      spriteRow: SPRITE_FRAMES[char.character].row,
      spriteCol: SPRITE_FRAMES[char.character].col,
    }));

    CHARACTERS.forEach(char => {
      this.memories[char.name] = [...SEED_MEMORIES[char.name]];
    });

    // 萤火虫粒子
    for (let i = 0; i < 20; i++) {
      this.particles.push({
        x: this.rng() * this.mapCols,
        y: this.rng() * this.mapRows,
        vx: (this.rng() - 0.5) * 0.01,
        vy: (this.rng() - 0.5) * 0.01,
        phase: this.rng() * Math.PI * 2,
        size: 1 + this.rng() * 2,
      });
    }

    this.generateStory();
  }

  loadTileset(img) { this.tilesetImg = img; this.prerenderMap(); }
  loadSprite(img) { this.spriteImg = img; }

  // ===== 预渲染地图到离屏 canvas =====
  prerenderMap() {
    if (!this.tilesetImg || !this.tilesetImg.complete) return;

    const ts = this.tileDim;
    const mapW = this.mapCols * ts;  // 48 * 32 = 1536
    const mapH = this.mapRows * ts;  // 48 * 32 = 1536

    this.mapCanvas = document.createElement('canvas');
    this.mapCanvas.width = mapW;
    this.mapCanvas.height = mapH;
    const mctx = this.mapCanvas.getContext('2d');
    mctx.imageSmoothingEnabled = false;

    // 渲染所有背景层 + 对象层
    const allLayers = [...this.bgTiles, ...this.objTiles];
    for (const layer of allLayers) {
      if (!layer) continue;
      for (let rowIdx = 0; rowIdx < layer.length; rowIdx++) {
        const row = layer[rowIdx];
        if (!row) continue;
        for (let colIdx = 0; colIdx < row.length; colIdx++) {
          const tileIdx = row[colIdx];
          if (tileIdx === -1 || tileIdx === undefined) continue;

          // 计算贴图在 tileset 中的位置
          const sx = (tileIdx % this.numTilesX) * ts;
          const sy = Math.floor(tileIdx / this.numTilesX) * ts;
          const dx = colIdx * ts;
          const dy = rowIdx * ts;

          mctx.drawImage(this.tilesetImg, sx, sy, ts, ts, dx, dy, ts, ts);
        }
      }
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.loop();
  }
  stop() { this.running = false; }

  loop = () => {
    if (!this.running) return;
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.1);
    this.lastTime = now;
    this.update(dt);
    this.render();
    requestAnimationFrame(this.loop);
  };

  update(dt) {
    const now = Date.now();
    if (now - this.dayStartTime > this.dayDuration) {
      this.dayCount++;
      this.dayStartTime = now;
      this.generateStory();
    }
    if (now - this.lastStoryTime > this.storyInterval) {
      this.lastStoryTime = now;
      this.generateStory();
    }

    this.npcs.forEach(npc => {
      npc.frameTime += dt;
      if (npc.frameTime > 0.25) { npc.frame = (npc.frame + 1) % 3; npc.frameTime = 0; }
      npc.stateTimer += dt;
      if (npc.talkCooldown > 0) npc.talkCooldown -= dt;

      switch (npc.state) {
        case 'wander': this.updateWander(npc, dt); break;
        case 'walk_to': this.updateWalkTo(npc, dt); break;
        case 'talk': this.updateTalk(npc, dt); break;
        case 'idle':
          if (npc.stateTimer > 2 + this.rng() * 3) {
            npc.state = 'wander'; this.pickNewDestination(npc); npc.stateTimer = 0;
          }
          break;
      }
      if (npc.state === 'wander' && npc.talkCooldown <= 0 && this.rng() < 0.003) {
        this.tryStartConversation(npc);
      }
    });

    this.bubbles = this.bubbles.filter(b => { b.life -= dt; return b.life > 0; });
    this.particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.phase += dt * 2;
      if (p.x < 0 || p.x > this.mapCols) p.vx *= -1;
      if (p.y < 0 || p.y > this.mapRows) p.vy *= -1;
    });
  }

  updateWander(npc, dt) {
    const dx = npc.tx - npc.x, dy = npc.ty - npc.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.3) { npc.state = 'idle'; npc.stateTimer = 0; return; }
    this.moveNpc(npc, dx / dist, dy / dist, dt);
  }

  updateWalkTo(npc, dt) {
    const dx = npc.tx - npc.x, dy = npc.ty - npc.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.5) {
      if (npc.partner && npc.partner.state === 'walk_to') {
        npc.state = 'talk'; npc.partner.state = 'talk';
        npc.stateTimer = 0; npc.partner.stateTimer = 0;
        this.startConversation(npc, npc.partner);
      } else {
        npc.state = 'wander'; this.pickNewDestination(npc);
      }
      return;
    }
    this.moveNpc(npc, dx / dist, dy / dist, dt);
  }

  updateTalk(npc, dt) {
    if (npc.stateTimer > 4 + this.rng() * 3) {
      npc.state = 'wander'; npc.talkCooldown = 10;
      this.pickNewDestination(npc); npc.stateTimer = 0;
      if (npc.partner) {
        const partner = npc.partner;
        partner.state = 'wander'; partner.talkCooldown = 10;
        this.pickNewDestination(partner); partner.stateTimer = 0;
        this.recordMemory(npc, partner);
        this.recordMemory(partner, npc);
        npc.partner = null; partner.partner = null;
      }
    }
  }

  moveNpc(npc, dirX, dirY, dt) {
    const speed = npc.speed * 60 * dt;
    npc.x += dirX * speed; npc.y += dirY * speed;
    // 限制在地图底部 2/3 区域（让角色在下半部分活动）
    npc.x = Math.max(2, Math.min(this.mapCols - 3, npc.x));
    npc.y = Math.max(this.mapRows * 0.5, Math.min(this.mapRows - 2, npc.y));
    if (Math.abs(dirX) > Math.abs(dirY)) npc.dir = dirX > 0 ? 'right' : 'left';
    else npc.dir = dirY > 0 ? 'down' : 'up';
  }

  pickNewDestination(npc) {
    npc.tx = 3 + this.rng() * (this.mapCols - 6);
    // 目标在地图下半部分
    npc.ty = this.mapRows * 0.5 + this.rng() * (this.mapRows * 0.5 - 3);
  }

  tryStartConversation(npc) {
    let closest = null, closestDist = 5;
    for (const other of this.npcs) {
      if (other === npc) continue;
      if (other.state !== 'wander' && other.state !== 'idle') continue;
      if (other.talkCooldown > 0) continue;
      const dist = Math.sqrt((npc.x - other.x) ** 2 + (npc.y - other.y) ** 2);
      if (dist < closestDist) { closest = other; closestDist = dist; }
    }
    if (closest) {
      if (closest.name === 'Bob' && this.rng() < 0.4) return;
      const midX = (npc.x + closest.x) / 2;
      const midY = (npc.y + closest.y) / 2;
      npc.state = 'walk_to'; npc.tx = midX + (this.rng() - 0.5) * 0.5;
      npc.ty = midY + (this.rng() - 0.5) * 0.5; npc.partner = closest;
      closest.state = 'walk_to'; closest.tx = midX + (this.rng() - 0.5) * 0.5;
      closest.ty = midY + (this.rng() - 0.5) * 0.5; closest.partner = npc;
    }
  }

  startConversation(npcA, npcB) {
    const lines = DIALOGUE_TEMPLATES[npcA.name] || [];
    if (lines.length > 0) {
      const line = lines[Math.floor(this.rng() * lines.length)].replace('{target}', npcB.name);
      this.bubbles.push({ npc: npcA, text: line, life: 3.5, maxLife: 3.5 });
    }
    setTimeout(() => {
      if (!this.running) return;
      const replyLines = DIALOGUE_TEMPLATES[npcB.name] || [];
      if (replyLines.length > 0) {
        const line = replyLines[Math.floor(this.rng() * replyLines.length)].replace('{target}', npcA.name);
        this.bubbles.push({ npc: npcB, text: line, life: 3.5, maxLife: 3.5 });
      }
    }, 1500);
  }

  recordMemory(npc, partner) {
    const templates = {
      Lucky: `I talked with ${partner.name} today.`,
      Bob: `${partner.name} interrupted my gardening.`,
      Alice: `My conversation with ${partner.name} revealed new patterns.`,
    };
    const description = (templates[npc.name] || `I had a conversation with ${partner.name}.`) + ` (Day ${this.dayCount})`;
    this.memories[npc.name].push({ description, importance: 5 + Math.floor(this.rng() * 5), time: `Day ${this.dayCount}` });
    if (this.memories[npc.name].length > 30) this.memories[npc.name].shift();
  }

  generateStory() {
    if (this.npcs.length < 2) return;
    const idx1 = Math.floor(this.rng() * this.npcs.length);
    let idx2 = Math.floor(this.rng() * (this.npcs.length - 1));
    if (idx2 >= idx1) idx2++;
    const template = STORY_EVENTS[Math.floor(this.rng() * STORY_EVENTS.length)];
    const story = template.replace('{char1}', this.npcs[idx1].name).replace('{char2}', this.npcs[idx2].name);
    this.storyLog.push({ day: this.dayCount, text: story, time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) });
    if (this.storyLog.length > 20) this.storyLog.shift();
  }

  // ===== 渲染 =====
  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ts = this.tileDim;

    ctx.save();
    ctx.globalAlpha = this.opacity;

    // ===== 绘制预渲染的地图 =====
    if (this.mapCanvas) {
      // 地图原始尺寸 1536x1536，缩放铺满屏幕宽度
      const mapPx = this.mapCols * ts; // 1536
      const scale = Math.max(w / mapPx, h / mapPx); // 铺满
      const drawW = mapPx * scale;
      const drawH = mapPx * scale;
      // 居中
      const offsetX = (w - drawW) / 2;
      const offsetY = (h - drawH) / 2;

      ctx.drawImage(this.mapCanvas, offsetX, offsetY, drawW, drawH);

      // 保存缩放参数供角色绘制使用
      this._renderScale = scale;
      this._renderOffsetX = offsetX;
      this._renderOffsetY = offsetY;
    } else {
      // 后备：纯色背景
      ctx.fillStyle = '#2d4a2b';
      ctx.fillRect(0, 0, w, h);
      this._renderScale = w / (this.mapCols * ts);
      this._renderOffsetX = 0;
      this._renderOffsetY = 0;
    }

    // ===== 萤火虫粒子 =====
    const scale = this._renderScale || 1;
    const offX = this._renderOffsetX || 0;
    const offY = this._renderOffsetY || 0;
    this.particles.forEach(p => {
      const alpha = 0.3 + 0.4 * Math.sin(p.phase);
      ctx.fillStyle = `rgba(255, 230, 100, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x * ts * scale + offX, p.y * ts * scale + offY, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // ===== 角色 =====
    this.npcs.forEach(npc => this.drawNpc(npc, scale, offX, offY));

    // ===== 对话气泡 =====
    this.bubbles.forEach(bubble => this.drawBubble(bubble, scale, offX, offY));

    ctx.restore();

    // UI 叠加层
    this.drawUI();
  }

  drawNpc(npc, scale, offX, offY) {
    const ctx = this.ctx;
    const ts = this.tileDim;
    const px = npc.x * ts * scale + offX;
    const py = npc.y * ts * scale + offY;
    const drawSize = ts * scale * this.npcScale * 0.6;

    // 阴影
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(px, py + drawSize * 0.45, drawSize * 0.3, drawSize * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();

    // 精灵图
    if (this.spriteImg && this.spriteImg.complete) {
      const dirOffset = { down: 0, left: 1, right: 2, up: 3 }[npc.dir] || 0;
      const col = npc.spriteCol + npc.frame;
      const row = npc.spriteRow + dirOffset;
      ctx.drawImage(this.spriteImg, col * 32, row * 32, 32, 32, px - drawSize / 2, py - drawSize / 2, drawSize, drawSize);
    } else {
      ctx.fillStyle = npc.color;
      ctx.beginPath();
      ctx.arc(px, py, drawSize * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 名字标签
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    const nameW = ctx.measureText(npc.name).width + 8;
    ctx.fillRect(px - nameW / 2, py - drawSize * 0.65, nameW, 12);
    ctx.fillStyle = '#fff';
    ctx.fillText(npc.name, px, py - drawSize * 0.56);

    if (npc.state === 'talk') {
      ctx.fillStyle = '#FFD700';
      ctx.font = '10px monospace';
      ctx.fillText('💬', px + drawSize * 0.3, py - drawSize * 0.3);
    }
  }

  drawBubble(bubble, scale, offX, offY) {
    const ctx = this.ctx;
    const ts = this.tileDim;
    const px = bubble.npc.x * ts * scale + offX;
    const py = bubble.npc.y * ts * scale + offY - ts * scale * 1.5;

    const alpha = Math.min(1, bubble.life);
    ctx.globalAlpha = alpha;
    ctx.font = '11px monospace';
    const text = bubble.text.length > 40 ? bubble.text.substring(0, 37) + '...' : bubble.text;
    const lines = this.wrapText(text, 180);
    const lineH = 14;
    const bubbleW = Math.max(...lines.map(l => ctx.measureText(l).width)) + 16;
    const bubbleH = lines.length * lineH + 10;

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, px - bubbleW / 2, py - bubbleH, bubbleW, bubbleH, 6);
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(px - 4, py); ctx.lineTo(px + 4, py); ctx.lineTo(px, py + 6);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';
    lines.forEach((line, i) => ctx.fillText(line, px, py - bubbleH + 8 + (i + 1) * lineH));
    ctx.globalAlpha = 1;
  }

  drawUI() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'left';

    const dayProgress = Math.min(1, (Date.now() - this.dayStartTime) / this.dayDuration);
    const infoLines = [`🏠 AI 小镇 — 第 ${this.dayCount} 天`, `⏱ ${Math.ceil((1 - dayProgress) * 60)}s 后新一天`];
    this.npcs.forEach(npc => {
      const stateIcon = { wander: '🚶', walk_to: '➡️', talk: '💬', idle: '😴' }[npc.state] || '❓';
      const memCount = this.memories[npc.name]?.length || 0;
      infoLines.push(`${stateIcon} ${npc.name} — ${memCount} 条记忆`);
    });

    let yOff = 8;
    infoLines.forEach(line => {
      const tw = ctx.measureText(line).width + 12;
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(8, yOff, tw, 16);
      ctx.fillStyle = '#fff';
      ctx.fillText(line, 14, yOff + 12);
      yOff += 18;
    });

    if (this.storyLog.length > 0) {
      const recent = this.storyLog.slice(-3).reverse();
      ctx.textAlign = 'right';
      let sy = 8;
      recent.forEach(s => {
        const line = `[D${s.day}] ${s.text}`;
        const displayLine = line.length > 35 ? line.substring(0, 32) + '...' : line;
        const tw = ctx.measureText(displayLine).width + 12;
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(w - tw - 8, sy, tw, 16);
        ctx.fillStyle = '#ffe082';
        ctx.fillText(displayLine, w - 14, sy + 12);
        sy += 18;
      });
    }
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  wrapText(text, maxWidth) {
    const ctx = this.ctx;
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
      const test = current ? current + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth) { if (current) lines.push(current); current = word; }
      else current = test;
    }
    if (current) lines.push(current);
    return lines;
  }

  getStatus() {
    return {
      day: this.dayCount,
      npcs: this.npcs.map(n => ({ name: n.name, state: n.state, position: { x: n.x, y: n.y } })),
      memories: Object.entries(this.memories).map(([name, mems]) => ({ character: name, count: mems.length, recent: mems.slice(-3) })),
      storyLog: this.storyLog.slice(-5),
    };
  }
}

export { AITown };
