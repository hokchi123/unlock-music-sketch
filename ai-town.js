// ============================================================
// AI 小镇 — 降级保真版
// 基于 a16z-infra/ai-town 的角色、记忆和对话系统
// 3 个角色 + 1 个场景 + 10 条记忆 + 自动剧情
// 纯前端 Canvas 渲染，无需 Convex / LLM API
// ============================================================

// ===== 精灵图帧定义（来自原项目 f1.ts / f3.ts / f4.ts） =====
// 32x32folk.png 精灵图布局：每行一个方向，每帧 32x32
// 行0=down, 行1=left, 行2=right, 行3=up，每行3帧动画
const SPRITE_FRAMES = {
  f1: { row: 0, col: 0 },  // Lucky  - 第1行第1个角色
  f3: { row: 0, col: 3 },  // Alice  - 第1行第4个角色
  f4: { row: 0, col: 6 },  // Bob    - 第1行第7个角色
};

// ===== 3 个角色定义（来自原项目 data/characters.ts） =====
const CHARACTERS = [
  {
    name: 'Lucky',
    character: 'f1',
    identity: 'Lucky is always happy and curious, and he loves cheese. He spends most of his time reading about the history of science and traveling through the galaxy. He\'s very articulate and infinitely patient, except when he sees a squirrel.',
    plan: 'You want to hear all the gossip.',
    color: '#4CAF50',
  },
  {
    name: 'Bob',
    character: 'f4',
    identity: 'Bob is always grumpy and he loves trees. He spends most of his time gardening by himself. When spoken to he\'ll respond but try and get out of the conversation as quickly as possible.',
    plan: 'You want to avoid people as much as possible.',
    color: '#8D6E63',
  },
  {
    name: 'Alice',
    character: 'f3',
    identity: 'Alice is a famous scientist. She is smarter than everyone else and has discovered mysteries of the universe no one else can understand. She often speaks in oblique riddles.',
    plan: 'You want to figure out how the world works.',
    color: '#9C27B0',
  },
];

// ===== 10 条预置记忆（模拟原项目 Convex 向量数据库中的记忆） =====
const SEED_MEMORIES = {
  Lucky: [
    { description: 'I had a wonderful conversation with Bob about his garden. He seemed less grumpy than usual.', importance: 6, time: 'Day 1' },
    { description: 'I found a wheel of cheese near the old oak tree. It was the best cheese I\'ve ever tasted!', importance: 8, time: 'Day 1' },
    { description: 'Alice told me a riddle about the stars. I think it means the universe is expanding.', importance: 7, time: 'Day 2' },
    { description: 'I saw a squirrel today and chased it for 10 minutes. It was exhilarating!', importance: 5, time: 'Day 2' },
    { description: 'Bob finally smiled when I brought him some tomato seeds for his garden.', importance: 7, time: 'Day 3' },
    { description: 'I finished reading "A Brief History of Time" today. Black holes are fascinating.', importance: 6, time: 'Day 3' },
    { description: 'Alice and I debated about quantum mechanics. She might be the smartest person I know.', importance: 8, time: 'Day 4' },
    { description: 'I cooked a cheese dish for everyone. Bob actually ate two servings!', importance: 6, time: 'Day 4' },
    { description: 'I dreamed about traveling to Mars last night. The red sand was warm under my feet.', importance: 4, time: 'Day 5' },
    { description: 'I told Bob a joke about trees today. He didn\'t laugh, but I think he wanted to.', importance: 5, time: 'Day 5' },
  ],
  Bob: [
    { description: 'Lucky wouldn\'t stop talking about cheese again. I just wanted to garden in peace.', importance: 5, time: 'Day 1' },
    { description: 'I planted new tomato seedlings today. They should bear fruit in six weeks.', importance: 6, time: 'Day 1' },
    { description: 'Alice asked me about the soil composition in my garden. At least someone appreciates the science.', importance: 7, time: 'Day 2' },
    { description: 'I found a rare moss growing on the north side of the old oak. Beautiful.', importance: 7, time: 'Day 2' },
    { description: 'Lucky brought me tomato seeds. I pretended not to care, but it was thoughtful.', importance: 8, time: 'Day 3' },
    { description: 'I pruned the apple tree today. It\'s going to produce twice as many apples this year.', importance: 6, time: 'Day 3' },
    { description: 'I overheard Alice explaining photosynthesis to Lucky. She got one detail wrong.', importance: 5, time: 'Day 4' },
    { description: 'Lucky\'s cheese dish was actually quite good. I\'ll never tell him that.', importance: 7, time: 'Day 4' },
    { description: 'A deer visited my garden at dawn. We stared at each other for five minutes.', importance: 6, time: 'Day 5' },
    { description: 'Sometimes I wonder if I should have gone to college. Then I look at my trees and feel okay.', importance: 8, time: 'Day 5' },
  ],
  Alice: [
    { description: 'I explained my theory about dark matter to Lucky. He actually understood some of it.', importance: 7, time: 'Day 1' },
    { description: 'The stars last night were particularly bright. I think I saw a new variable star.', importance: 8, time: 'Day 1' },
    { description: 'I told Lucky a riddle: "What grows when it shrinks?" He still hasn\'t figured it out.', importance: 5, time: 'Day 2' },
    { description: 'Bob\'s garden has surprisingly diverse soil microbiome. I should study it.', importance: 7, time: 'Day 2' },
    { description: 'I had a breakthrough on my unified field theory today. The equations finally balance.', importance: 9, time: 'Day 3' },
    { description: 'I tried to explain quantum entanglement to Bob. He walked away after 30 seconds.', importance: 5, time: 'Day 3' },
    { description: 'Lucky and I had a brilliant debate about the multiverse theory. He\'s sharper than he seems.', importance: 8, time: 'Day 4' },
    { description: 'I observed an unusual light pattern near the forest. It could be atmospheric refraction... or something else.', importance: 8, time: 'Day 4' },
    { description: 'I realized my riddle about the horizon was wrong. The answer is actually a shadow, not the sky.', importance: 6, time: 'Day 5' },
    { description: 'The universe spoke to me today. It said: "Keep looking." So I shall.', importance: 9, time: 'Day 5' },
  ],
};

// ===== 对话模板（模拟 LLM 生成的角色间对话） =====
const DIALOGUE_TEMPLATES = {
  Lucky: [
    "Hey {target}! Guess what? I found the most amazing cheese today!",
    "I was reading about black holes last night. Did you know they can slow down time?",
    "Have you seen any squirrels around? I love chasing squirrels!",
    "You know what, {target}? Life is too short to be grumpy. Want some cheese?",
    "I had the wildest dream about Mars. The sand was red and warm!",
  ],
  Bob: [
    "...Oh, it's you. I was just pruning my trees.",
    "Can we make this quick? My tomatoes need watering.",
    "Hmph. Nobody appreciates a well-tended garden these days.",
    "Did you know that oak trees can live for 200 years? Not that anyone cares.",
    "Sometimes I wonder... nah, forget it. Go away.",
  ],
  Alice: [
    "Ah, {target}. I was just observing the light patterns. Fascinating, really.",
    "Tell me: what do you think exists between a thought and a memory?",
    "The universe is a riddle wrapped in an equation, {target}.",
    "I had a breakthrough today. The constants... they're not constant.",
    "Do you see that star? It died a thousand years ago, but its light just reached us.",
  ],
};

// ===== 剧情事件模板（每日自动生成的小剧情） =====
const STORY_EVENTS = [
  '{char1} and {char2} had a heated debate near the old oak tree.',
  '{char1} discovered something unusual by the river and told {char2}.',
  '{char2} shared a meal with {char1} while watching the sunset.',
  '{char1} got lost in thought while {char2} tried to snap them out of it.',
  'A mysterious light appeared in the sky. {char1} and {char2} both saw it.',
  '{char1} helped {char2} with their garden, though {char2} would never admit needing help.',
  '{char1} told a terrible joke. {char2} pretended not to hear it.',
  '{char1} and {char2} sat in silence, watching the fireflies.',
];

// ===== Mulberry32 PRNG（与海报工厂一致，可复现） =====
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ============================================================
// AI 小镇引擎
// ============================================================

class AITown {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false; // 像素风

    this.tileSize = 32;
    this.mapWidth = 25;
    this.mapHeight = 18;
    this.npcScale = options.npcScale || 1.5; // 角色缩放
    this.opacity = options.opacity || 0.35;  // 背景透明度

    this.npcs = [];
    this.memories = {};
    this.conversations = [];
    this.storyLog = [];
    this.dayCount = 1;
    this.dayStartTime = Date.now();
    this.dayDuration = 60000; // 1分钟 = 1天（加速演示）

    this.spriteImg = null;
    this.rng = mulberry32(options.seed || 42);
    this.running = false;
    this.lastStoryTime = Date.now();
    this.storyInterval = 15000; // 每15秒生成一段剧情

    this.bubbles = []; // 对话气泡
    this.particles = []; // 环境粒子（萤火虫等）

    this.init();
  }

  init() {
    // 创建角色
    this.npcs = CHARACTERS.map((char, i) => ({
      ...char,
      x: 3 + i * 7 + this.rng() * 2,
      y: 4 + this.rng() * 8,
      tx: 3 + i * 7,  // 目标位置
      ty: 4 + this.rng() * 8,
      dir: 'down',
      frame: 0,
      frameTime: 0,
      speed: 0.02 + this.rng() * 0.01,
      state: 'wander',  // wander, walk_to, talk, idle
      stateTimer: 0,
      partner: null,
      talkCooldown: 0,
      spriteRow: SPRITE_FRAMES[char.character].row,
      spriteCol: SPRITE_FRAMES[char.character].col,
    }));

    // 初始化记忆
    CHARACTERS.forEach(char => {
      this.memories[char.name] = [...SEED_MEMORIES[char.name]];
    });

    // 生成环境粒子（萤火虫）
    for (let i = 0; i < 15; i++) {
      this.particles.push({
        x: this.rng() * this.mapWidth,
        y: this.rng() * this.mapHeight,
        vx: (this.rng() - 0.5) * 0.01,
        vy: (this.rng() - 0.5) * 0.01,
        phase: this.rng() * Math.PI * 2,
        size: 1 + this.rng() * 2,
      });
    }

    // 初始剧情
    this.generateStory();
  }

  loadSprite(img) {
    this.spriteImg = img;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.loop();
  }

  stop() {
    this.running = false;
  }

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

    // 检查天数
    if (now - this.dayStartTime > this.dayDuration) {
      this.dayCount++;
      this.dayStartTime = now;
      this.generateStory();
    }

    // 定期生成剧情
    if (now - this.lastStoryTime > this.storyInterval) {
      this.lastStoryTime = now;
      this.generateStory();
    }

    // 更新 NPC
    this.npcs.forEach(npc => {
      npc.frameTime += dt;
      if (npc.frameTime > 0.25) {
        npc.frame = (npc.frame + 1) % 3;
        npc.frameTime = 0;
      }

      npc.stateTimer += dt;
      if (npc.talkCooldown > 0) npc.talkCooldown -= dt;

      switch (npc.state) {
        case 'wander':
          this.updateWander(npc, dt);
          break;
        case 'walk_to':
          this.updateWalkTo(npc, dt);
          break;
        case 'talk':
          this.updateTalk(npc, dt);
          break;
        case 'idle':
          if (npc.stateTimer > 2 + this.rng() * 3) {
            npc.state = 'wander';
            this.pickNewDestination(npc);
            npc.stateTimer = 0;
          }
          break;
      }

      // 随机发起对话
      if (npc.state === 'wander' && npc.talkCooldown <= 0 && this.rng() < 0.003) {
        this.tryStartConversation(npc);
      }
    });

    // 更新对话气泡
    this.bubbles = this.bubbles.filter(b => {
      b.life -= dt;
      return b.life > 0;
    });

    // 更新粒子
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += dt * 2;
      if (p.x < 0 || p.x > this.mapWidth) p.vx *= -1;
      if (p.y < 0 || p.y > this.mapHeight) p.vy *= -1;
    });
  }

  updateWander(npc, dt) {
    const dx = npc.tx - npc.x;
    const dy = npc.ty - npc.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 0.3) {
      npc.state = 'idle';
      npc.stateTimer = 0;
      return;
    }

    this.moveNpc(npc, dx / dist, dy / dist, dt);
  }

  updateWalkTo(npc, dt) {
    const dx = npc.tx - npc.x;
    const dy = npc.ty - npc.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 0.5) {
      // 到达对话位置
      if (npc.partner && npc.partner.state === 'walk_to') {
        npc.state = 'talk';
        npc.partner.state = 'talk';
        npc.stateTimer = 0;
        npc.partner.stateTimer = 0;
        this.startConversation(npc, npc.partner);
      } else {
        npc.state = 'wander';
        this.pickNewDestination(npc);
      }
      return;
    }

    this.moveNpc(npc, dx / dist, dy / dist, dt);
  }

  updateTalk(npc, dt) {
    if (npc.stateTimer > 4 + this.rng() * 3) {
      // 结束对话
      npc.state = 'wander';
      npc.talkCooldown = 10;
      this.pickNewDestination(npc);
      npc.stateTimer = 0;

      // 记录对话记忆
      if (npc.partner) {
        const partner = npc.partner;
        partner.state = 'wander';
        partner.talkCooldown = 10;
        this.pickNewDestination(partner);
        partner.stateTimer = 0;

        // 生成记忆
        this.recordMemory(npc, partner);
        this.recordMemory(partner, npc);

        npc.partner = null;
        partner.partner = null;
      }
    }
  }

  moveNpc(npc, dirX, dirY, dt) {
    const speed = npc.speed * 60 * dt;
    npc.x += dirX * speed;
    npc.y += dirY * speed;

    // 限制在地图范围内
    npc.x = Math.max(1, Math.min(this.mapWidth - 2, npc.x));
    npc.y = Math.max(1, Math.min(this.mapHeight - 2, npc.y));

    // 更新方向
    if (Math.abs(dirX) > Math.abs(dirY)) {
      npc.dir = dirX > 0 ? 'right' : 'left';
    } else {
      npc.dir = dirY > 0 ? 'down' : 'up';
    }
  }

  pickNewDestination(npc) {
    npc.tx = 2 + this.rng() * (this.mapWidth - 4);
    npc.ty = 2 + this.rng() * (this.mapHeight - 4);
  }

  tryStartConversation(npc) {
    // 寻找最近的空闲 NPC
    let closest = null;
    let closestDist = 5;
    for (const other of this.npcs) {
      if (other === npc) continue;
      if (other.state !== 'wander' && other.state !== 'idle') continue;
      if (other.talkCooldown > 0) continue;
      const dist = Math.sqrt(
        (npc.x - other.x) ** 2 + (npc.y - other.y) ** 2
      );
      if (dist < closestDist) {
        closest = other;
        closestDist = dist;
      }
    }

    if (closest) {
      // Bob 有 40% 概率拒绝对话
      if (closest.name === 'Bob' && this.rng() < 0.4) return;

      // 设置双方走向中间点
      const midX = (npc.x + closest.x) / 2;
      const midY = (npc.y + closest.y) / 2;

      npc.state = 'walk_to';
      npc.tx = midX + (this.rng() - 0.5) * 0.5;
      npc.ty = midY + (this.rng() - 0.5) * 0.5;
      npc.partner = closest;

      closest.state = 'walk_to';
      closest.tx = midX + (this.rng() - 0.5) * 0.5;
      closest.ty = midY + (this.rng() - 0.5) * 0.5;
      closest.partner = npc;
    }
  }

  startConversation(npcA, npcB) {
    // 生成对话气泡
    const lines = DIALOGUE_TEMPLATES[npcA.name] || [];
    if (lines.length > 0) {
      const line = lines[Math.floor(this.rng() * lines.length)]
        .replace('{target}', npcB.name);
      this.bubbles.push({
        npc: npcA,
        text: line,
        life: 3.5,
        maxLife: 3.5,
      });
    }

    // 延迟回复
    setTimeout(() => {
      if (!this.running) return;
      const replyLines = DIALOGUE_TEMPLATES[npcB.name] || [];
      if (replyLines.length > 0) {
        const line = replyLines[Math.floor(this.rng() * replyLines.length)]
          .replace('{target}', npcA.name);
        this.bubbles.push({
          npc: npcB,
          text: line,
          life: 3.5,
          maxLife: 3.5,
        });
      }
    }, 1500);
  }

  recordMemory(npc, partner) {
    const templates = {
      Lucky: `I talked with ${partner.name} today. They seemed interesting as always.`,
      Bob: `${partner.name} interrupted my gardening. But it wasn\'t entirely unpleasant.`,
      Alice: `My conversation with ${partner.name} revealed new patterns in the social fabric.`,
    };

    const description = (templates[npc.name] || `I had a conversation with ${partner.name}.`)
      + ` (Day ${this.dayCount})`;

    this.memories[npc.name].push({
      description,
      importance: 5 + Math.floor(this.rng() * 5),
      time: `Day ${this.dayCount}`,
    });

    // 限制记忆数量
    if (this.memories[npc.name].length > 30) {
      this.memories[npc.name].shift();
    }
  }

  generateStory() {
    if (this.npcs.length < 2) return;

    // 随机选两个角色
    const idx1 = Math.floor(this.rng() * this.npcs.length);
    let idx2 = Math.floor(this.rng() * (this.npcs.length - 1));
    if (idx2 >= idx1) idx2++;

    const char1 = this.npcs[idx1].name;
    const char2 = this.npcs[idx2].name;

    const template = STORY_EVENTS[Math.floor(this.rng() * STORY_EVENTS.length)];
    const story = template
      .replace('{char1}', char1)
      .replace('{char2}', char2);

    this.storyLog.push({
      day: this.dayCount,
      text: story,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    });

    // 保留最近 20 条剧情
    if (this.storyLog.length > 20) {
      this.storyLog.shift();
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ts = this.tileSize;

    ctx.save();
    ctx.globalAlpha = this.opacity;

    // ===== 背景地图（简单像素草地 + 装饰） =====
    // 草地底色
    ctx.fillStyle = '#2d4a2b';
    ctx.fillRect(0, 0, w, h);

    // 草地纹理（棋盘格）
    for (let y = 0; y < this.mapHeight; y++) {
      for (let x = 0; x < this.mapWidth; x++) {
        const shade = (x + y) % 2 === 0 ? '#2d4a2b' : '#345a32';
        ctx.fillStyle = shade;
        ctx.fillRect(x * ts, y * ts, ts, ts);
      }
    }

    // 添加小路
    ctx.fillStyle = '#6b5b3e';
    const pathY = Math.floor(this.mapHeight / 2);
    for (let x = 0; x < this.mapWidth; x++) {
      ctx.fillRect(x * ts, pathY * ts, ts, ts);
      ctx.fillRect(x * ts, (pathY + 1) * ts, ts, ts);
    }

    // 装饰：树、水、花
    const decorRng = mulberry32(123);
    for (let i = 0; i < 12; i++) {
      const dx = Math.floor(decorRng() * this.mapWidth);
      const dy = Math.floor(decorRng() * this.mapHeight);
      // 避开小路
      if (dy === pathY || dy === pathY + 1) continue;
      const type = Math.floor(decorRng() * 3);
      if (type === 0) {
        // 树
        ctx.fillStyle = '#1a3a1a';
        ctx.beginPath();
        ctx.arc(dx * ts + ts / 2, dy * ts + ts / 2, ts * 0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4a3a1a';
        ctx.fillRect(dx * ts + ts * 0.4, dy * ts + ts * 0.6, ts * 0.2, ts * 0.4);
      } else if (type === 1) {
        // 水
        ctx.fillStyle = '#2a5a8a';
        ctx.fillRect(dx * ts, dy * ts, ts, ts);
        ctx.fillStyle = '#3a7aaa';
        ctx.fillRect(dx * ts + 4, dy * ts + 4, ts - 8, ts - 8);
      } else {
        // 花
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(dx * ts + ts / 2, dy * ts + ts / 2, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(dx * ts + ts / 2, dy * ts + ts / 2, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ===== 萤火虫粒子 =====
    this.particles.forEach(p => {
      const alpha = 0.3 + 0.4 * Math.sin(p.phase);
      ctx.fillStyle = `rgba(255, 230, 100, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x * ts, p.y * ts, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // ===== 角色 =====
    this.npcs.forEach(npc => {
      this.drawNpc(npc);
    });

    // ===== 对话气泡 =====
    this.bubbles.forEach(bubble => {
      this.drawBubble(bubble);
    });

    ctx.restore();

    // ===== UI 叠加层（不受透明度影响） =====
    this.drawUI();
  }

  drawNpc(npc) {
    const ctx = this.ctx;
    const ts = this.tileSize;
    const px = npc.x * ts;
    const py = npc.y * ts;
    const scale = this.npcScale;
    const drawSize = ts * scale;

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

      ctx.drawImage(
        this.spriteImg,
        col * 32, row * 32, 32, 32,
        px - drawSize / 2, py - drawSize / 2, drawSize, drawSize
      );
    } else {
      // 后备：彩色圆形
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

    // 状态指示
    if (npc.state === 'talk') {
      ctx.fillStyle = '#FFD700';
      ctx.font = '10px monospace';
      ctx.fillText('💬', px + drawSize * 0.3, py - drawSize * 0.3);
    }
  }

  drawBubble(bubble) {
    const ctx = this.ctx;
    const ts = this.tileSize;
    const px = bubble.npc.x * ts;
    const py = bubble.npc.y * ts - ts * 1.2;

    const alpha = Math.min(1, bubble.life);
    ctx.globalAlpha = alpha;

    // 气泡背景
    ctx.font = '11px monospace';
    const text = bubble.text.length > 40 ? bubble.text.substring(0, 37) + '...' : bubble.text;
    const lines = this.wrapText(text, 180);
    const lineH = 14;
    const bubbleW = Math.max(...lines.map(l => ctx.measureText(l).width)) + 16;
    const bubbleH = lines.length * lineH + 10;

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;

    // 圆角矩形气泡
    this.roundRect(ctx, px - bubbleW / 2, py - bubbleH, bubbleW, bubbleH, 6);
    ctx.fill();
    ctx.stroke();

    // 气泡尾巴
    ctx.beginPath();
    ctx.moveTo(px - 4, py);
    ctx.lineTo(px + 4, py);
    ctx.lineTo(px, py + 6);
    ctx.closePath();
    ctx.fill();

    // 文字
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';
    lines.forEach((line, i) => {
      ctx.fillText(line, px, py - bubbleH + 8 + (i + 1) * lineH);
    });

    ctx.globalAlpha = 1;
  }

  drawUI() {
    const ctx = this.ctx;
    const w = this.canvas.width;

    // 左上角：天数 + 角色状态
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'left';

    const dayProgress = Math.min(1, (Date.now() - this.dayStartTime) / this.dayDuration);
    const infoLines = [
      `🏠 AI 小镇 — 第 ${this.dayCount} 天`,
      `⏱ ${Math.ceil((1 - dayProgress) * 60)}s 后新一天`,
    ];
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

    // 右上角：最近剧情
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
      if (ctx.measureText(test).width > maxWidth) {
        if (current) lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  // 获取当前状态摘要（供外部调用）
  getStatus() {
    return {
      day: this.dayCount,
      npcs: this.npcs.map(n => ({
        name: n.name,
        state: n.state,
        position: { x: n.x, y: n.y },
      })),
      memories: Object.entries(this.memories).map(([name, mems]) => ({
        character: name,
        count: mems.length,
        recent: mems.slice(-3),
      })),
      storyLog: this.storyLog.slice(-5),
    };
  }
}

// 导出
export { AITown };
