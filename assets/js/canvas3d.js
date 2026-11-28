export function initCanvas3D() {
  const cv = document.getElementById("bg3d");
  if (!cv) return { setScene() {} };
  const cx = cv.getContext("2d");
  const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W, H, P = [], mx = 0, my = 0, ang = 0, raf = null;

  const scene = {
    isLight: document.documentElement.dataset.theme === "light",
    particles: ["99,102,241", "34,211,238", "167,139,250"],
    lineColor: "122,140,255",
    shape: "sphere"
  };

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function computeTarget(i, n, shape) {
    const t = i / n;
    if (shape === "cube") {
      // Structured 3D architectural lattice for Java / OOP
      const side = Math.ceil(Math.cbrt(n));
      const ix = i % side;
      const iy = Math.floor(i / side) % side;
      const iz = Math.floor(i / (side * side));
      const span = 230;
      return {
        tx: ((ix / (side - 1 || 1)) - 0.5) * span,
        ty: ((iy / (side - 1 || 1)) - 0.5) * span,
        tz: ((iz / (side - 1 || 1)) - 0.5) * span
      };
    }
    if (shape === "helix") {
      // Double-helix DNA stream for Python / Data
      const strand = i % 2 === 0 ? 1 : -1;
      const angle = t * Math.PI * 6;
      const radius = 115;
      return {
        tx: Math.cos(angle) * radius * strand,
        ty: (t - 0.5) * 310,
        tz: Math.sin(angle) * radius * strand
      };
    }
    if (shape === "torus") {
      // Interlocking memory ring for Rust / Systems
      const u = t * Math.PI * 2;
      const v = (i * 13.7) % (Math.PI * 2);
      const R = 140, r = 52;
      return {
        tx: (R + r * Math.cos(v)) * Math.cos(u),
        ty: r * Math.sin(v) * 1.2,
        tz: (R + r * Math.cos(v)) * Math.sin(u)
      };
    }
    // Default organic sphere cloud
    const u = ((i * 1.6180339) % 1) * 2 - 1;
    const th = i * 2.39996;
    const r = 75 + ((i * 37) % 155);
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    return {
      tx: r * s * Math.cos(th),
      ty: r * u * 0.78,
      tz: r * s * Math.sin(th)
    };
  }

  function seed() {
    const n = W < 700 ? 60 : 125;
    P = [];
    for (let i = 0; i < n; i++) {
      const tgt = computeTarget(i, n, scene.shape);
      P.push({
        x: tgt.tx, y: tgt.ty, z: tgt.tz,
        tx: tgt.tx, ty: tgt.ty, tz: tgt.tz,
        c: i % 3
      });
    }
  }

  function retarget() {
    const n = P.length;
    for (let i = 0; i < n; i++) {
      const tgt = computeTarget(i, n, scene.shape);
      P[i].tx = tgt.tx;
      P[i].ty = tgt.ty;
      P[i].tz = tgt.tz;
    }
  }

  function draw() {
    cx.clearRect(0, 0, W, H);
    const ox = W * 0.76;
    const oy = H * 0.36;
    const f = 340;
    ang += 0.0018;

    const ry = ang + mx * 0.28;
    const rx = my * 0.2 + 0.32;

    const pt = P.map(p => {
      // Smoothly morph coordinates toward active language geometry
      p.x += (p.tx - p.x) * 0.045;
      p.y += (p.ty - p.y) * 0.045;
      p.z += (p.tz - p.z) * 0.045;

      const x = p.x * Math.cos(ry) + p.z * Math.sin(ry);
      const z1 = -p.x * Math.sin(ry) + p.z * Math.cos(ry);
      const y = p.y * Math.cos(rx) - z1 * Math.sin(rx);
      const z = p.y * Math.sin(rx) + z1 * Math.cos(rx);
      const s = f / (f + z + 300);
      return [ox + x * s, oy + y * s, s];
    });

    // Higher opacity & stroke weight in light mode so network lines remain crisp
    const baseLineAlpha = scene.isLight ? 0.24 : 0.13;
    const baseDotAlpha = scene.isLight ? 0.82 : 0.62;
    cx.lineWidth = scene.isLight ? 1.25 : 1;

    for (let i = 0; i < pt.length; i++) {
      for (let j = i + 1; j < pt.length; j++) {
        const dx = pt[i][0] - pt[j][0];
        const dy = pt[i][1] - pt[j][1];
        const d2 = dx * dx + dy * dy;
        if (d2 < 7200) {
          const alpha = (baseLineAlpha * (1 - d2 / 7200) * pt[i][2]).toFixed(3);
          cx.strokeStyle = `rgba(${scene.lineColor},${alpha})`;
          cx.beginPath();
          cx.moveTo(pt[i][0], pt[i][1]);
          cx.lineTo(pt[j][0], pt[j][1]);
          cx.stroke();
        }
      }
    }

    P.forEach((p, i) => {
      const color = scene.particles[p.c % scene.particles.length];
      const alpha = Math.min(1, baseDotAlpha * pt[i][2]).toFixed(3);
      const radius = (scene.isLight ? 1.5 : 1.15) + pt[i][2] * 1.9;
      cx.fillStyle = `rgba(${color},${alpha})`;
      cx.beginPath();
      cx.arc(pt[i][0], pt[i][1], radius, 0, 6.2832);
      cx.fill();
    });
  }

  function loop() {
    draw();
    raf = requestAnimationFrame(loop);
  }

  addEventListener("resize", () => { size(); seed(); if (REDUCE) draw(); });
  addEventListener("mousemove", e => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
    else if (!raf && !REDUCE) loop();
  });

  size();
  seed();
  if (REDUCE) draw(); else loop();

  return {
    setScene({ isLight, particles, lineColor, shape }) {
      if (typeof isLight === "boolean") scene.isLight = isLight;
      if (particles) scene.particles = particles;
      if (lineColor) scene.lineColor = lineColor;
      if (shape && shape !== scene.shape) {
        scene.shape = shape;
        retarget();
      }
      if (REDUCE) draw();
    }
  };
}
