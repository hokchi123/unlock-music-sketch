// ============================================================
// AI 小镇 — 降级保真版 v3
// 基于 a16z-infra/ai-town 的角色、记忆和对话系统
// 使用原版 gentle-obj.png 贴图 + gentle.js 地图数据
// 3 个角色 + 1 个场景 + 10 条记忆 + 自动剧情
// ============================================================

// ===== 原版地图数据 =====
import { bgtiles, objmap, tiledim, tilesetpxw, tilesetpxh, mapwidth, mapheight } from './gentle-map.js';

// ===== 精灵帧定义（精确复制自原版 spritesheets/f1.ts f3.ts f4.ts） =====
// 每个角色 4 方向 × 3 帧，坐标为精灵图中的像素位置
const SPRITE_DATA = {
  f1: { // Lucky
    down:  { x: 0,   y: 0  },
    left:  { x: 0,   y: 32 },
    right: { x: 0,   y: 64 },
    up:    { x: 0,   y: 96 },
  },
  f3: { // Alice
    down:  { x: 192, y: 0  },
    left:  { x: 192, y: 32 },
    right: { x: 192, y: 65 },
    up:    { x: 192, y: 96 },
  },
  f4: { // Bob
    down:  { x: 288, y: 0  },
    left:  { x: 288, y: 32 },
    right: { x: 288, y: 64 },
    up:    { x: 288, y: 96 },
  },
};

// ===== 3 个角色定义 =====
const CHARACTERS = [
  { name: 'Lucky', character: 'f1', color: '#4CAF50' },
  { name: 'Bob',   character: 'f4', color: '#8D6E63' },
  { name: 'Alice', character: 'f3', color: '#9C27B0' },
];

// ===== 10 条预置记忆（中文） =====
const SEED_MEMORIES = {
  Lucky: [
    { description: '我和 Bob 聊了他花园的事，很开心。', importance: 6, time: '第1天' },
    { description: '我在老橡树旁边发现了一整块奶酪！', importance: 8, time: '第1天' },
    { description: 'Alice 给我出了一个关于星星的谜语。', importance: 7, time: '第2天' },
    { description: '今天看到一只松鼠，追了它十分钟。', importance: 5, time: '第2天' },
    { description: '我给 Bob 带了番茄种子，他终于笑了。', importance: 7, time: '第3天' },
    { description: '我读完了《时间简史》，太精彩了。', importance: 6, time: '第3天' },
    { description: 'Alice 和我讨论了量子力学的问题。', importance: 8, time: '第4天' },
    { description: '我给大家做了一道奶酪料理。', importance: 6, time: '第4天' },
    { description: '昨晚我梦见自己去了火星。', importance: 4, time: '第5天' },
    { description: '今天给 Bob 讲了个关于树的笑话。', importance: 5, time: '第5天' },
  ],
  Bob: [
    { description: 'Lucky 又在不停地说奶酪的事了。', importance: 5, time: '第1天' },
    { description: '今天种了新的番茄苗。', importance: 6, time: '第1天' },
    { description: 'Alice 来问我土壤的成分。', importance: 7, time: '第2天' },
    { description: '我在老橡树上发现了一种罕见的苔藓。', importance: 7, time: '第2天' },
    { description: 'Lucky 给我带了番茄种子，挺贴心的。', importance: 8, time: '第3天' },
    { description: '今天修剪了苹果树。', importance: 6, time: '第3天' },
    { description: '我听到 Alice 给 Lucky 讲光合作用。', importance: 5, time: '第4天' },
    { description: 'Lucky 做的奶酪料理居然还挺好吃。', importance: 7, time: '第4天' },
    { description: '黎明时有一只鹿来到了我的花园。', importance: 6, time: '第5天' },
    { description: '有时候我在想，如果当初上了大学会怎样。', importance: 8, time: '第5天' },
  ],
  Alice: [
    { description: '我给 Lucky 讲了我的暗物质理论。', importance: 7, time: '第1天' },
    { description: '昨晚的星星格外明亮。', importance: 8, time: '第1天' },
    { description: '我给 Lucky 出了个谜语，他到现在还没猜出来。', importance: 5, time: '第2天' },
    { description: 'Bob 的花园里土壤微生物群落出奇地丰富。', importance: 7, time: '第2天' },
    { description: '今天统一场论有了重大突破！', importance: 9, time: '第3天' },
    { description: '我试着给 Bob 解释量子纠缠。', importance: 5, time: '第3天' },
    { description: 'Lucky 和我讨论了多元宇宙，非常精彩。', importance: 8, time: '第4天' },
    { description: '我在森林附近观察到了异常的光线模式。', importance: 8, time: '第4天' },
    { description: '我意识到关于地平线的谜语其实是我搞错了。', importance: 6, time: '第5天' },
    { description: '宇宙今天对我说话了，它说："继续寻找吧。"', importance: 9, time: '第5天' },
  ],
};

// ===== 对话模板（中文） =====
const DIALOGUE_TEMPLATES = {
  Lucky: [
    '嘿 {target}！你猜怎么着？我今天找到了超棒的奶酪！',
    '我昨晚在看关于黑洞的书，太神奇了！',
    '你看到附近的松鼠了吗？',
    '人生苦短，别那么严肃嘛。来点奶酪？',
    '我做了一个关于火星的梦，太疯狂了！',
    '{target}，你觉得宇宙的尽头是什么？',
    '我今天在老橡树下面发现了一朵奇怪的蘑菇。',
  ],
  Bob: [
    '……哦，是你啊。我正在修剪树木。',
    '能快点吗？我的番茄还等着浇水呢。',
    '现在没人欣赏一个打理良好的花园了。',
    '橡树可以活两百年。不过没人关心这个。',
    '有时候我在想……算了， forget it。',
    '你又来了？我刚好想一个人待着。',
    '别踩我的花。那边，小心点。',
  ],
  Alice: [
    '啊，{target}。我刚才在观察光线模式。',
    '告诉我：一个想法和一段记忆之间存在着什么？',
    '宇宙是一个被方程式包裹的谜语。',
    '我今天有了一个突破——常数不是恒定的。',
    '你看到那颗星了吗？它在千年前就已死去。',
    '时间和空间不过是同一枚硬币的两面。',
    '我昨晚梦到了一个公式，醒来就忘了。',
  ],
};

// ===== 剧情事件（中文） =====
const STORY_EVENTS = [
  '{char1} 和 {char2} 在老橡树旁进行了一场激烈的辩论。',
  '{char1} 在河边发现了不寻常的东西，告诉了 {char2}。',
  '{char2} 和 {char1} 一起看着日落，分享了食物。',
  '{char1} 陷入了沉思，{char2} 试图把他拉回现实。',
  '天空中出现了一道神秘的光，{char1} 和 {char2} 都看到了。',
  '{char1} 帮 {char2} 打理了花园。',
  '{char1} 讲了一个冷笑话，{char2} 假装没听到。',
  '{char1} 和 {char2} 静静地坐着，看萤火虫飞舞。',
  '{char1} 和 {char2} 在篝火旁聊到了深夜。',
  '{char2} 给 {char1} 看了自己种的稀有植物。',
];

// ===== 记忆模板（中文） =====
const MEMORY_TEMPLATES = {
  Lucky: '今天和 {partner} 聊了天，很有趣。',
  Bob: '{partner} 又来打扰我种树了。',
  Alice: '和 {partner} 的对话揭示了一些新的模式。',
};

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
    this.tileDim = tiledim || 32;
    this.tileSetPxW = tilesetpxw || 1440;
    this.tileSetPxH = tilesetpxh || 1024;
    this.mapCols = mapwidth || 64;    // 地图宽度（tile 数）
    this.mapRows = mapheight || 48;   // 地图高度（tile 数）
    this.bgTiles = bgtiles;
    this.objTiles = objmap;
    this.numTilesX = Math.floor(this.tileSetPxW / this.tileDim); // 45
    this.numTilesY = Math.floor(this.tileSetPxH / this.tileDim); // 32

    this.npcScale = options.npcScale || 1.5;
    this.bgOpacity = options.opacity || 0.55;  // 背景透明度
    this.npcOpacity = 1.0;                      // 角色不透明

    this.npcs = [];
    this.memories = {};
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
    this.mapCanvas = null;

    // 可视区域边界（tile 坐标），在 render 中动态计算
    this._visibleBounds = { xMin: 0, xMax: this.mapCols, yMin: 0, yMax: this.mapRows };

    this.init();
  }

  init() {
    // 创建角色 —— 初始位置在地图中央偏下
    const startY = Math.floor(this.mapRows * 0.5);
    this.npcs = CHARACTERS.map((char, i) => ({
      ...char,
      x: 10 + i * 15 + this.rng() * 3,
      y: startY + this.rng() * (this.mapRows * 0.4),
      tx: 10 + i * 15,
      ty: startY + this.rng() * (this.mapRows * 0.4),
      dir: 'down',
      frame: 0,
      frameTime: 0,
      speed: 0.75 + this.rng() * 0.3,  // 接近原版 0.75 tiles/sec
      state: 'wander',
      stateTimer: 0,
      partner: null,
      talkCooldown: 0,
    }));

    CHARACTERS.forEach(char => {
      this.memories[char.name] = [...SEED_MEMORIES[char.name]];
    });

    // 萤火虫粒子
    for (let i = 0; i < 25; i++) {
      this.particles.push({
        x: this.rng() * this.mapCols,
        y: this.rng() * this.mapRows,
        vx: (this.rng() - 0.5) * 0.015,
        vy: (this.rng() - 0.5) * 0.015,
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
    const mapPxW = this.mapCols * ts;  // 64 * 32 = 2048
    const mapPxH = this.mapRows * ts;  // 48 * 32 = 1536

    this.mapCanvas = document.createElement('canvas');
    this.mapCanvas.width = mapPxW;
    this.mapCanvas.height = mapPxH;
    const mctx = this.mapCanvas.getContext('2d');
    mctx.imageSmoothingEnabled = false;

    // 渲染所有背景层 + 对象层
    // 原版数据格式: layer[x][y]，x=水平(0..63)，y=垂直(0..47)
    const allLayers = [...this.bgTiles, ...this.objTiles];
    for (const layer of allLayers) {
      if (!layer) continue;
      for (let x = 0; x < layer.length; x++) {
        const col = layer[x];
        if (!col) continue;
        for (let y = 0; y < col.length; y++) {
          const tileIdx = col[y];
          if (tileIdx === -1 || tileIdx === undefined || tileIdx === null) continue;

          // 贴图在 tileset 中的像素位置
          const sx = (tileIdx % this.numTilesX) * ts;
          const sy = Math.floor(tileIdx / this.numTilesX) * ts;
          // 在地图画布上的像素位置
          const dx = x * ts;  // x 是水平
          const dy = y * ts;  // y 是垂直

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
      if (npc.state === 'wander' && npc.talkCooldown <= 0 && this.rng() < 0.004) {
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
    const speed = npc.speed * dt;  // tiles per second
    npc.x += dirX * speed;
    npc.y += dirY * speed;

    // 限制在可视区域内（使用上一帧计算的可视边界）
    const b = this._visibleBounds;
    const margin = 1;  // 距离边缘 1 tile 的缓冲
    npc.x = Math.max(b.xMin + margin, Math.min(b.xMax - margin, npc.x));
    npc.y = Math.max(b.yMin + margin, Math.min(b.yMax - margin, npc.y));

    if (Math.abs(dirX) > Math.abs(dirY)) npc.dir = dirX > 0 ? 'right' : 'left';
    else npc.dir = dirY > 0 ? 'down' : 'up';
  }

  pickNewDestination(npc) {
    const b = this._visibleBounds;
    const margin = 2;
    npc.tx = b.xMin + margin + this.rng() * (b.xMax - b.xMin - margin * 2);
    npc.ty = b.yMin + margin + this.rng() * (b.yMax - b.yMin - margin * 2);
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
      this.bubbles.push({ npc: npcA, text: line, life: 4, maxLife: 4 });
    }
    setTimeout(() => {
      if (!this.running) return;
      const replyLines = DIALOGUE_TEMPLATES[npcB.name] || [];
      if (replyLines.length > 0) {
        const line = replyLines[Math.floor(this.rng() * replyLines.length)].replace('{target}', npcA.name);
        this.bubbles.push({ npc: npcB, text: line, life: 4, maxLife: 4 });
      }
    }, 1800);
  }

  recordMemory(npc, partner) {
    const template = MEMORY_TEMPLATES[npc.name] || '今天和 {partner} 聊了天。';
    const description = template.replace('{partner}', partner.name) + `（第${this.dayCount}天）`;
    this.memories[npc.name].push({ description, importance: 5 + Math.floor(this.rng() * 5), time: `第${this.dayCount}天` });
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

  // ===== 计算可视区域（tile 坐标） =====
  computeVisibleBounds(scale, offX, offY) {
    const ts = this.tileDim;
    const w = this.canvas.width;
    const h = this.canvas.height;
    // 屏幕像素 → tile 坐标: tile = (pixel - offset) / (ts * scale)
    const xMin = Math.max(0, (0 - offX) / (ts * scale));
    const xMax = Math.min(this.mapCols, (w - offX) / (ts * scale));
    const yMin = Math.max(0, (0 - offY) / (ts * scale));
    const yMax = Math.min(this.mapRows, (h - offY) / (ts * scale));
    this._visibleBounds = { xMin, xMax, yMin, yMax };
  }

  // ===== 渲染 =====
  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ts = this.tileDim;

    // ===== 1. 绘制背景地图（带透明度） =====
    let scale, offX, offY;
    if (this.mapCanvas) {
      const mapPxW = this.mapCols * ts;  // 2048
      const mapPxH = this.mapRows * ts;  // 1536
      scale = Math.max(w / mapPxW, h / mapPxH);  // 铺满
      const drawW = mapPxW * scale;
      const drawH = mapPxH * scale;
      offX = (w - drawW) / 2;
      offY = (h - drawH) / 2;

      ctx.save();
      ctx.globalAlpha = this.bgOpacity;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.mapCanvas, offX, offY, drawW, drawH);
      ctx.restore();
    } else {
      ctx.fillStyle = '#2d4a2b';
      ctx.fillRect(0, 0, w, h);
      scale = w / (this.mapCols * ts);
      offX = 0;
      offY = 0;
    }

    // 计算可视区域，供角色边界限制使用
    this.computeVisibleBounds(scale, offX, offY);

    // ===== 2. 绘制萤火虫粒子（不透明） =====
    this.particles.forEach(p => {
      const alpha = 0.3 + 0.4 * Math.sin(p.phase);
      ctx.fillStyle = `rgba(255, 230, 100, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x * ts * scale + offX, p.y * ts * scale + offY, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // ===== 3. 绘制角色（完全不透明） =====
    this.npcs.forEach(npc => this.drawNpc(npc, scale, offX, offY));

    // ===== 4. 绘制对话气泡（不透明） =====
    this.bubbles.forEach(bubble => this.drawBubble(bubble, scale, offX, offY));

    // ===== 5. UI 叠加层 =====
    this.drawUI();
  }

  drawNpc(npc, scale, offX, offY) {
    const ctx = this.ctx;
    const ts = this.tileDim;
    const px = npc.x * ts * scale + offX;
    const py = npc.y * ts * scale + offY;
    const drawSize = ts * scale * this.npcScale;

    // 阴影
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(px, py + drawSize * 0.42, drawSize * 0.28, drawSize * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // 精灵图 —— 使用精确的像素坐标
    if (this.spriteImg && this.spriteImg.complete) {
      const spriteInfo = SPRITE_DATA[npc.character];
      if (spriteInfo) {
        const dirData = spriteInfo[npc.dir] || spriteInfo.down;
        const sx = dirData.x + npc.frame * 32;  // 每帧偏移 32px
        const sy = dirData.y;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          this.spriteImg,
          sx, sy, 32, 32,                    // 源
          px - drawSize / 2, py - drawSize / 2, drawSize, drawSize  // 目标
        );
      }
    } else {
      // 后备：彩色圆圈
      ctx.fillStyle = npc.color;
      ctx.beginPath();
      ctx.arc(px, py, drawSize * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 名字标签
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    const nameW = ctx.measureText(npc.name).width + 8;
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(px - nameW / 2, py - drawSize * 0.62, nameW, 14);
    ctx.fillStyle = '#fff';
    ctx.fillText(npc.name, px, py - drawSize * 0.52);

    // 对话状态指示
    if (npc.state === 'talk') {
      ctx.font = '12px monospace';
      ctx.fillText('💬', px + drawSize * 0.35, py - drawSize * 0.2);
    }
  }

  drawBubble(bubble, scale, offX, offY) {
    const ctx = this.ctx;
    const ts = this.tileDim;
    const px = bubble.npc.x * ts * scale + offX;
    const py = bubble.npc.y * ts * scale + offY - ts * scale * 1.8;

    const alpha = Math.min(1, bubble.life);
    ctx.globalAlpha = alpha;
    ctx.font = '12px "Microsoft YaHei", "PingFang SC", sans-serif';
    const text = bubble.text.length > 28 ? bubble.text.substring(0, 25) + '...' : bubble.text;
    const textWidth = ctx.measureText(text).width;
    const bubbleW = textWidth + 16;
    const bubbleH = 24;

    // 气泡背景
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, px - bubbleW / 2, py - bubbleH, bubbleW, bubbleH, 6);
    ctx.fill();
    ctx.stroke();

    // 气泡尾巴
    ctx.beginPath();
    ctx.moveTo(px - 4, py);
    ctx.lineTo(px + 4, py);
    ctx.lineTo(px, py + 6);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();

    // 文字
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';
    ctx.fillText(text, px, py - bubbleH / 2 + 4);
    ctx.globalAlpha = 1;
  }

  drawUI() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    ctx.font = 'bold 12px "Microsoft YaHei", monospace';
    ctx.textAlign = 'left';

    const dayProgress = Math.min(1, (Date.now() - this.dayStartTime) / this.dayDuration);
    const infoLines = [`🏠 AI 小镇 — 第 ${this.dayCount} 天`, `⏱ ${Math.ceil((1 - dayProgress) * 60)}秒后新一天`];
    this.npcs.forEach(npc => {
      const stateIcon = { wander: '🚶', walk_to: '➡️', talk: '💬', idle: '😴' }[npc.state] || '❓';
      const memCount = this.memories[npc.name]?.length || 0;
      infoLines.push(`${stateIcon} ${npc.name} — ${memCount}条记忆`);
    });

    let yOff = 8;
    infoLines.forEach(line => {
      const tw = ctx.measureText(line).width + 12;
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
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
        const displayLine = line.length > 30 ? line.substring(0, 27) + '...' : line;
        const tw = ctx.measureText(displayLine).width + 12;
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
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
