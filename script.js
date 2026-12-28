const wishes = [
  "Chúc gia đình mình một năm mới an khang thịnh vượng, công việc hanh thông, sức khỏe dồi dào và tràn đầy hạnh phúc.",
  "Xuân mới đến rồi, mong nhà mình mãi ấm áp bằng tiếng cười, tràn đầy may mắn và luôn sum vầy bên nhau.",
  "Chúc mọi người trong gia đình luôn bình an trong từng bước đi, gặp nhiều điều tốt lành và thành công trong mọi việc.",
  "Năm mới chúc ba mẹ luôn mạnh khỏe, các con tiến bộ từng ngày và gia đình mình luôn yêu thương, gắn bó.",
  "Chúc một năm mới đủ đầy niềm vui, rộn ràng may mắn, xinh đẹp hạnh phúc và vạn sự như ý."
].map((wish) => wish.normalize("NFC"));

const wishText = document.getElementById("wishText");
const wishButton = document.getElementById("wishButton");
let wishIndex = 0;

wishButton.addEventListener("click", () => {
  wishIndex = (wishIndex + 1) % wishes.length;
  wishText.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 450, easing: "ease-out" }
  );
  wishText.textContent = wishes[wishIndex];
});

const canvas = document.getElementById("petalCanvas");
const ctx = canvas.getContext("2d");
let petals = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createPetal(initial = false) {
  return {
    x: Math.random() * window.innerWidth,
    y: initial ? Math.random() * window.innerHeight : -20,
    size: 5 + Math.random() * 8,
    speed: 0.35 + Math.random() * 0.75,
    drift: -0.45 + Math.random() * 0.9,
    rotation: Math.random() * Math.PI,
    spin: -0.018 + Math.random() * 0.036,
    color: Math.random() > 0.45 ? "#ffc0c8" : "#ffd56a"
  };
}

function animatePetals() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const petal of petals) {
    petal.y += petal.speed;
    petal.x += petal.drift + Math.sin(petal.y * 0.018) * 0.22;
    petal.rotation += petal.spin;

    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate(petal.rotation);
    ctx.fillStyle = petal.color;
    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    ctx.ellipse(0, 0, petal.size * 0.65, petal.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (petal.y > window.innerHeight + 25) {
      Object.assign(petal, createPetal());
      petal.y = -20;
    }
  }

  requestAnimationFrame(animatePetals);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
petals = Array.from({ length: 34 }, () => createPetal(true));
animatePetals();
