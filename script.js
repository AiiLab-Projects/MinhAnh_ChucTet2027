/* ---------- Lời chúc ---------- */
const wishes = [
  "Chúc gia đình mình một năm mới vui vẻ, mạnh khỏe, hạnh phúc và thành công!",
  "Chúc gia đình mình một năm mới an khang thịnh vượng, công việc hanh thông, sức khỏe dồi dào và tràn đầy hạnh phúc.",
  "Xuân mới đến rồi, mong nhà mình mãi ấm áp bằng tiếng cười, tràn đầy may mắn và luôn sum vầy bên nhau.",
  "Chúc mọi người trong gia đình luôn bình an trong từng bước đi, gặp nhiều điều tốt lành và thành công trong mọi việc.",
  "Năm mới chúc ba mẹ luôn mạnh khỏe, các con tiến bộ từng ngày và gia đình mình luôn yêu thương, gắn bó.",
  "Chúc một năm mới đủ đầy niềm vui, rộn ràng may mắn, xinh đẹp hạnh phúc và vạn sự như ý."
].map((wish) => wish.normalize("NFC"));

const wishText = document.getElementById("wishText");
const wishButton = document.getElementById("wishButton");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let wishIndex = 0;

wishButton.addEventListener("click", () => {
  wishIndex = (wishIndex + 1) % wishes.length;
  wishText.textContent = wishes[wishIndex];
  if (calm) return;
  wishText.animate(
    [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
    { duration: 450, easing: "ease-out" }
  );
  launch();
  setTimeout(launch, 260);
});

/* ---------- Khung vẽ ---------- */
const layers = ["skyCanvas", "branchCanvas", "petalCanvas"].map((id) => {
  const canvas = document.getElementById(id);
  return { canvas, ctx: canvas.getContext("2d") };
});
const [sky, branch, air] = layers;
let W = 0, H = 0, tall = false;

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  tall = W <= 820 || W / H <= 1;
  for (const { canvas, ctx } of layers) {
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  drawBranches();
}

/* ---------- Cành đào: vẽ một lần, số ngẫu nhiên cố định nên lần nào cũng giống nhau ---------- */
let seed = 1;
function rnd(min = 0, max = 1) {
  seed = (seed * 16807) % 2147483647;
  return min + (seed / 2147483647) * (max - min);
}

function drawBranches() {
  const unit = tall ? Math.min(W, H * 0.6) / 620 : Math.min(W / 1280, H / 760);
  const flowers = [];

  function grow(x, y, angle, length, width, depth) {
    const steps = Math.max(5, Math.round(length / (13 * unit)));
    const step = length / steps;
    let side = rnd() > 0.5 ? 1 : -1;
    for (let i = 0; i < steps; i++) {
      const w0 = width * (1 - (i / steps) * 0.72);
      const w1 = width * (1 - ((i + 1) / steps) * 0.72);
      angle += rnd(-0.17, 0.17);
      const nx = x + Math.cos(angle) * step;
      const ny = y + Math.sin(angle) * step;
      const px = -Math.sin(angle), py = Math.cos(angle);
      const c = branch.ctx;
      c.fillStyle = "#2a0b10";
      c.beginPath();
      c.moveTo(x + px * w0, y + py * w0);
      c.lineTo(nx + px * w1, ny + py * w1);
      c.lineTo(nx - px * w1, ny - py * w1);
      c.lineTo(x - px * w0, y - py * w0);
      c.fill();
      c.beginPath();
      c.arc(nx, ny, w1, 0, 7);
      c.fill();
      c.strokeStyle = "rgba(214,120,96,.45)";
      c.lineWidth = Math.max(0.5, w1 * 0.3);
      c.beginPath();
      c.moveTo(x - px * w0 * 0.55, y - py * w0 * 0.55);
      c.lineTo(nx - px * w1 * 0.55, ny - py * w1 * 0.55);
      c.stroke();
      x = nx; y = ny;

      if (depth < 3 && i > 1 && i % (depth === 0 ? 4 : 3) === 0) {
        grow(x, y, angle + side * rnd(0.45, 0.95), length * rnd(0.26, 0.42), w1 * 0.62, depth + 1);
        side *= -1;
      }
      if (depth > 0 && rnd() < (tall ? 0.36 : 0.2)) flowers.push([x + rnd(-5, 5) * unit, y + rnd(-5, 5) * unit]);
    }
    flowers.push([x, y]);
  }

  branch.ctx.clearRect(0, 0, W, H);
  seed = 2027;
  if (tall) {
    grow(W + 10, H * 0.05, Math.PI - 0.32, W * 0.86, 8 * unit, 0);
  } else {
    grow(W + 10, H * 0.1, Math.PI - 0.38, W * 0.42, 11 * unit, 0);
    grow(W + 10, H * 0.5, Math.PI - 0.1, W * 0.2, 6 * unit, 1);
  }
  for (const [x, y] of flowers) {
    if (!tall && x < W * 0.52) continue;
    if (rnd() < 0.24) drawBud(x, y, rnd(3, 5) * unit);
    else drawFlower(x, y, rnd(8, 15) * unit);
  }
}

function drawBud(x, y, r) {
  const c = branch.ctx;
  c.fillStyle = "#e0567a";
  c.beginPath();
  c.ellipse(x, y, r * 0.8, r, rnd(0, 3), 0, 7);
  c.fill();
}

function drawFlower(x, y, r) {
  const c = branch.ctx;
  c.save();
  c.translate(x, y);
  c.rotate(rnd(0, 6));
  c.scale(1, rnd(0.68, 1));
  c.shadowColor = "rgba(70,8,24,.35)";
  c.shadowBlur = r * 0.35;
  const deep = rnd() > 0.6;
  for (let i = 0; i < 5; i++) {
    c.rotate((Math.PI * 2) / 5);
    const g = c.createLinearGradient(0, 0, 0, -r);
    g.addColorStop(0, "#d94c74");
    g.addColorStop(0.42, deep ? "#f597b1" : "#fbb9c9");
    g.addColorStop(1, deep ? "#fdc6d3" : "#ffeaee");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-r * 0.75, -r * 0.35, -r * 0.55, -r * 1.05, -r * 0.08, -r);
    c.lineTo(0, -r * 0.9);
    c.lineTo(r * 0.08, -r);
    c.bezierCurveTo(r * 0.55, -r * 1.05, r * 0.75, -r * 0.35, 0, 0);
    c.fill();
  }
  c.shadowBlur = 0;
  c.strokeStyle = "#b32b52";
  c.fillStyle = "#ffd977";
  c.lineWidth = r * 0.05;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2, d = r * (i % 2 ? 0.42 : 0.3);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    c.stroke();
    c.beginPath();
    c.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.07, 0, 7);
    c.fill();
  }
  c.restore();
}

/* ---------- Đèn trời, pháo hoa, cánh đào ---------- */
const any = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

const lanterns = Array.from({ length: 13 }, () => ({
  x: Math.random(), y: Math.random(), s: any(0.35, 1), t: any(0, 6)
}));
const petals = Array.from({ length: 26 }, () => ({
  x: Math.random(), y: Math.random(), s: any(4, 8), v: any(0.4, 1), a: any(0, 6), w: any(-0.02, 0.02)
}));
let sparks = [];

function drawLantern(l, time) {
  const c = sky.ctx, s = l.s * (tall ? 15 : 20);
  // Đèn chỉ bay ở vùng trời trống, không đi qua lời chúc
  const x = (tall ? l.x : 0.5 + l.x * 0.5) * W + Math.sin(time / 2600 + l.t) * 9;
  const y = l.y * H * (tall ? 0.37 : 0.8);
  c.save();
  c.translate(x, y);
  c.globalAlpha = (0.45 + l.s * 0.5) * Math.max(0, Math.min(1, (1 - l.y) * 6));
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, s * 2.6);
  glow.addColorStop(0, "rgba(255,176,84,.5)");
  glow.addColorStop(1, "rgba(255,140,60,0)");
  c.fillStyle = glow;
  c.fillRect(-s * 3, -s * 3, s * 6, s * 6);
  const body = c.createLinearGradient(0, -s, 0, s * 0.8);
  body.addColorStop(0, "#e8763a");
  body.addColorStop(1, "#ffe7a6");
  c.fillStyle = body;
  c.beginPath();
  c.moveTo(-s * 0.42, s * 0.75);
  c.bezierCurveTo(-s * 0.75, -s * 0.3, -s * 0.6, -s, 0, -s);
  c.bezierCurveTo(s * 0.6, -s, s * 0.75, -s * 0.3, s * 0.42, s * 0.75);
  c.fill();
  c.restore();
}

function launch() {
  // Nổ ở hai bên mặt trăng cho rõ trên nền trời tối
  const x = W * (tall ? pick([any(0.08, 0.2), any(0.08, 0.2), 0.96]) : pick([any(0.49, 0.54), any(0.88, 0.96)]));
  const y = H * (tall ? any(0.08, 0.3) : any(0.12, 0.42));
  const color = pick(["#ffd98a", "#ff9fb0", "#fff1cf", "#ffb06a"]);
  const count = 80, power = any(2.1, 3.3) * (tall ? 0.75 : 1);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2, v = power * any(0.55, 1);
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, fade: any(0.008, 0.015), color });
  }
}

let last = 0, nextShow = 1200;
function frame(time) {
  const dt = Math.min((time - last) / 16.7, 3) || 1;
  last = time;

  sky.ctx.clearRect(0, 0, W, H);
  for (const l of lanterns) {
    l.y -= 0.00022 * (0.5 + l.s) * dt;
    if (l.y < -0.08) { l.y = 1; l.x = Math.random(); }
    drawLantern(l, time);
  }

  air.ctx.clearRect(0, 0, W, H);
  if (time > nextShow) { launch(); nextShow = time + any(3200, 5600); }
  sparks = sparks.filter((p) => p.life > 0);
  air.ctx.lineCap = "round";
  for (const p of sparks) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vx *= 0.982; p.vy = p.vy * 0.982 + 0.018 * dt;
    p.life -= p.fade * dt;
    air.ctx.globalAlpha = Math.max(p.life, 0);
    air.ctx.strokeStyle = p.color;
    air.ctx.lineWidth = 1.7;
    air.ctx.beginPath();
    air.ctx.moveTo(p.x, p.y);
    air.ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5);
    air.ctx.stroke();
  }
  air.ctx.fillStyle = "#ffc3d0";
  for (const p of petals) {
    p.y += (p.v * dt) / H;
    p.x -= (p.v * 0.55 * dt) / W;
    p.a += p.w * dt;
    if (p.y > 1.03 || p.x < -0.03) { p.y = -0.03; p.x = any(0.2, 1.3); }
    air.ctx.save();
    air.ctx.translate(p.x * W, p.y * H);
    air.ctx.rotate(p.a);
    air.ctx.globalAlpha = 0.75;
    air.ctx.beginPath();
    air.ctx.moveTo(0, -p.s);
    air.ctx.quadraticCurveTo(p.s * 0.9, 0, 0, p.s);
    air.ctx.quadraticCurveTo(-p.s * 0.6, 0, 0, -p.s);
    air.ctx.fill();
    air.ctx.restore();
  }
  air.ctx.globalAlpha = 1;
  if (!calm) requestAnimationFrame(frame);
}

window.addEventListener("resize", resize);
resize();
requestAnimationFrame(frame);
