// Create and control the low-level 2D particle canvas used by the dictionary.
export function initCanvas3D() {
  const cv = document.getElementById("bg3d");
  if (!cv) return { setScene() {} };
  const cx = cv.getContext("2d");
  const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W,
    H,
    P = [],
    mx = 0,
    my = 0,
    ang = 0,
    raf = null;

  const scene = {
    isLight: document.documentElement.dataset.theme === "light",
    particles: ["99,102,241", "34,211,238", "167,139,250"],
    lineColor: "122,140,255",
    shape: "sphere",
  };

  // Match canvas pixels to the viewport while respecting the device pixel ratio.
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Place a particle at a position along an edge of a geometric shape.
  function edgeTarget(i, n, vertices, edges) {
    const position = (i / n) * edges.length;
    const edgeIndex = Math.min(edges.length - 1, Math.floor(position));
    const progress = position - edgeIndex;
    const [startIndex, endIndex] = edges[edgeIndex];
    const start = vertices[startIndex];
    const end = vertices[endIndex];

    return {
      tx: start[0] + (end[0] - start[0]) * progress,
      ty: start[1] + (end[1] - start[1]) * progress,
      tz: start[2] + (end[2] - start[2]) * progress,
    };
  }

  // Convert a particle index into a destination for the selected shape.
  function computeTarget(i, n, shape) {
    const t = i / n;
    if (shape === "cube") {
      // Structured 3D architectural lattice for Java
      const side = Math.ceil(Math.cbrt(n));
      const ix = i % side;
      const iy = Math.floor(i / side) % side;
      const iz = Math.floor(i / (side * side));
      const span = 230;
      return {
        tx: (ix / (side - 1 || 1) - 0.5) * span,
        ty: (iy / (side - 1 || 1) - 0.5) * span,
        tz: (iz / (side - 1 || 1) - 0.5) * span,
      };
    }
    if (shape === "helix") {
      // Double-helix particle stream for DSA
      const strand = i % 2 === 0 ? 1 : -1;
      const angle = t * Math.PI * 6;
      const radius = 115;
      return {
        tx: Math.cos(angle) * radius * strand,
        ty: (t - 0.5) * 310,
        tz: Math.sin(angle) * radius * strand,
      };
    }
    if (shape === "torus") {
      // Interlocking ring for Redis
      const u = t * Math.PI * 2;
      const v = (i * 13.7) % (Math.PI * 2);
      const R = 140,
        r = 52;
      return {
        tx: (R + r * Math.cos(v)) * Math.cos(u),
        ty: r * Math.sin(v) * 1.2,
        tz: (R + r * Math.cos(v)) * Math.sin(u),
      };
    }
    if (shape === "cone") {
      const angle = i * 2.39996;
      const radius = 145 * t;
      return {
        tx: radius * Math.cos(angle),
        ty: (t - 0.5) * 280,
        tz: radius * Math.sin(angle),
      };
    }
    if (shape === "cylinder") {
      const angle = i * 2.39996;
      const radius = 125;
      return {
        tx: radius * Math.cos(angle),
        ty: (t - 0.5) * 280,
        tz: radius * Math.sin(angle),
      };
    }
    if (shape === "pyramid") {
      const vertices = [
        [-130, 100, -130],
        [130, 100, -130],
        [130, 100, 130],
        [-130, 100, 130],
        [0, -150, 0],
      ];
      const edges = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [0, 4],
        [1, 4],
        [2, 4],
        [3, 4],
      ];
      return edgeTarget(i, n, vertices, edges);
    }
    if (shape === "mobius") {
      const u = t * Math.PI * 2;
      const v = (((i * 0.61803398875) % 1) * 2 - 1) * 58;
      const radius = 125 + v * Math.cos(u / 2);
      return {
        tx: radius * Math.cos(u),
        ty: radius * Math.sin(u),
        tz: v * Math.sin(u / 2),
      };
    }
    if (shape === "trefoil") {
      const u = t * Math.PI * 2;
      const scale = 42;
      return {
        tx: scale * (Math.sin(u) + 2 * Math.sin(2 * u)),
        ty: scale * (Math.cos(u) - 2 * Math.cos(2 * u)),
        tz: -scale * Math.sin(3 * u),
      };
    }
    if (shape === "spiral") {
      const arm = i % 3;
      const progress = Math.floor(i / 3) / Math.ceil(n / 3);
      const angle = progress * Math.PI * 4 + arm * ((Math.PI * 2) / 3);
      const radius = 18 + progress * 145;
      return {
        tx: radius * Math.cos(angle),
        ty: radius * Math.sin(angle),
        tz: (progress - 0.5) * 48,
      };
    }
    if (shape === "network") {
      const vertices = [
        [-145, 0, 0],
        [-90, 90, 35],
        [-25, 140, -35],
        [50, 95, 60],
        [140, 35, -20],
        [-100, -85, -65],
        [-10, -130, 45],
        [100, -90, 0],
        [20, 5, 145],
        [-10, 0, -140],
      ];
      const edges = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [0, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [1, 8],
        [8, 3],
        [2, 9],
        [9, 6],
        [0, 8],
        [4, 9],
        [5, 8],
      ];
      return edgeTarget(i, n, vertices, edges);
    }
    if (shape === "tetrahedron") {
      const vertices = [
        [0, 150, 0],
        [-130, -75, 110],
        [130, -75, 110],
        [0, -75, -150],
      ];
      const edges = [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 2],
        [2, 3],
        [3, 1],
      ];
      return edgeTarget(i, n, vertices, edges);
    }
    if (shape === "octahedron") {
      const vertices = [
        [150, 0, 0],
        [-150, 0, 0],
        [0, 150, 0],
        [0, -150, 0],
        [0, 0, 150],
        [0, 0, -150],
      ];
      const edges = [
        [0, 2],
        [0, 3],
        [0, 4],
        [0, 5],
        [1, 2],
        [1, 3],
        [1, 4],
        [1, 5],
        [2, 4],
        [2, 5],
        [3, 4],
        [3, 5],
      ];
      return edgeTarget(i, n, vertices, edges);
    }
    if (shape === "icosahedron") {
      const phi = (1 + Math.sqrt(5)) / 2;
      const rawVertices = [
        [0, 1, phi],
        [0, 1, -phi],
        [0, -1, phi],
        [0, -1, -phi],
        [1, phi, 0],
        [1, -phi, 0],
        [-1, phi, 0],
        [-1, -phi, 0],
        [phi, 0, 1],
        [phi, 0, -1],
        [-phi, 0, 1],
        [-phi, 0, -1],
      ];
      const scale = 150 / Math.sqrt(1 + phi * phi);
      const vertices = rawVertices.map((vertex) =>
        vertex.map((value) => value * scale),
      );
      const edges = [];
      for (let a = 0; a < rawVertices.length; a++) {
        for (let b = a + 1; b < rawVertices.length; b++) {
          const distanceSquared = rawVertices[a].reduce(
            (sum, value, axis) => sum + (value - rawVertices[b][axis]) ** 2,
            0,
          );
          if (distanceSquared < 4.01) edges.push([a, b]);
        }
      }
      return edgeTarget(i, n, vertices, edges);
    }
    if (shape === "star") {
      const vertices = [];
      for (const z of [-45, 45]) {
        for (let point = 0; point < 10; point++) {
          const angle = -Math.PI / 2 + (point * Math.PI) / 5;
          const radius = point % 2 === 0 ? 150 : 65;
          vertices.push([
            radius * Math.cos(angle),
            radius * Math.sin(angle),
            z,
          ]);
        }
      }
      const edges = [];
      for (let face = 0; face < 2; face++) {
        const offset = face * 10;
        for (let point = 0; point < 10; point++) {
          edges.push([offset + point, offset + ((point + 1) % 10)]);
          edges.push([offset + point, offset + ((point + 2) % 10)]);
        }
      }
      for (let point = 0; point < 10; point++) edges.push([point, point + 10]);
      return edgeTarget(i, n, vertices, edges);
    }
    if (shape === "wave") {
      const angle = t * Math.PI * 4;
      const width = (t - 0.5) * 320;
      const offset = (((i * 0.61803398875) % 1) - 0.5) * 70;
      return {
        tx: width,
        ty: Math.sin(angle) * 80 + offset * 0.4,
        tz: Math.cos(angle) * 25 + offset,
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
      tz: r * s * Math.sin(th),
    };
  }

  // Create particles with initial and target positions.
  function seed() {
    const n = W < 700 ? 60 : 125;
    P = [];
    for (let i = 0; i < n; i++) {
      const tgt = computeTarget(i, n, scene.shape);
      P.push({
        x: tgt.tx,
        y: tgt.ty,
        z: tgt.tz,
        tx: tgt.tx,
        ty: tgt.ty,
        tz: tgt.tz,
        c: i % 3,
      });
    }
  }

  // Recalculate targets so the existing particles smoothly morph into a shape.
  function retarget() {
    const n = P.length;
    for (let i = 0; i < n; i++) {
      const tgt = computeTarget(i, n, scene.shape);
      P[i].tx = tgt.tx;
      P[i].ty = tgt.ty;
      P[i].tz = tgt.tz;
    }
  }

  // Rotate particles, draw near-neighbor lines, and paint colored dots.
  function draw() {
    cx.clearRect(0, 0, W, H);
    const ox = W * 0.76;
    const oy = H * 0.36;
    const f = 340;
    ang += 0.0018;

    const ry = ang + mx * 0.28;
    const rx = my * 0.2 + 0.32;

    const pt = P.map((p) => {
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

  // Schedule the next animation frame.
  function loop() {
    draw();
    raf = requestAnimationFrame(loop);
  }

  addEventListener("resize", () => {
    size();
    seed();
    if (REDUCE) draw();
  });
  addEventListener(
    "mousemove",
    (e) => {
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = null;
    } else if (!raf && !REDUCE) loop();
  });

  size();
  seed();
  if (REDUCE) draw();
  else loop();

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
    },
  };
}
