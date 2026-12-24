"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PapersWall3DProps {
  /** 0 = loose papers, 100 = all in order */
  tidy: number;
}

function createPaperTexture(k: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  const g = c.getContext("2d")!;
  c.width = 256;
  c.height = 336;

  const bg = ["#ffffff", "#ffffff", "#ffffff", "#ffffff", "#0e57a6", "#dd222d", "#3a63c9"][k];
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 336);

  const dark = k > 3;
  const a = dark ? "#ffffff" : "#14285f";
  const l = dark ? "rgba(255,255,255,0.45)" : "#c6d2e6";
  const bar = (x: number, y: number, w: number, h: number, f: string) => {
    g.fillStyle = f;
    g.fillRect(x, y, w, h);
  };

  const sign = (currency: string) => {
    g.fillStyle = "#14285f";
    g.font = "800 38px sans-serif";
    g.textAlign = "right";
    g.fillText(currency, 232, 48);
  };

  if (k === 0) {
    bar(24, 24, 110, 18, "#0e57a6");
    for (let i = 0; i < 8; i++) {
      bar(24, 70 + i * 26, 90 + ((i * 37) % 60), 9, l);
      bar(190, 70 + i * 26, 42, 9, a);
    }
    bar(24, 288, 208, 3, a);
    sign("£");
    bar(150, 302, 82, 14, a);
  }
  if (k === 1) {
    bar(0, 0, 256, 58, "#14285f");
    bar(24, 22, 90, 14, "#ffffff");
    for (let i = 0; i < 6; i++) {
      bar(24, 84 + i * 22, 208 - ((i * 29) % 80), 9, l);
    }
    g.strokeStyle = "#dd222d";
    g.lineWidth = 6;
    g.save();
    g.translate(164, 270);
    g.rotate(-0.2);
    g.strokeRect(-62, -24, 124, 48);
    g.fillStyle = "#dd222d";
    g.font = "800 26px sans-serif";
    g.textAlign = "center";
    g.fillText("PASSED", 0, 10);
    g.restore();
  }
  if (k === 2) {
    bar(24, 24, 130, 14, a);
    [60, 84, 72, 120, 104, 150, 176].forEach((h, i) => {
      bar(26 + i * 30, 290 - h, 20, h, i === 6 ? "#dd222d" : "#0e57a6");
    });
    bar(24, 296, 208, 4, a);
  }
  if (k === 3) {
    bar(24, 24, 70, 14, "#dd222d");
    sign("$");
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 4; x++) {
        bar(24 + x * 54, 62 + y * 36, 46, 27, (x + y) % 4 ? "#e4ecf8" : "#bcd0ee");
      }
    }
  }
  if (dark) {
    bar(24, 28, 120, 16, a);
    for (let i = 0; i < 5; i++) {
      bar(24, 74 + i * 24, 200 - ((i * 43) % 90), 9, l);
    }
    g.strokeStyle = "#ffffff";
    g.lineWidth = 15;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    g.moveTo(84, 262);
    g.lineTo(116, 292);
    g.lineTo(176, 226);
    g.stroke();
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

interface PaperItem {
  k: number;
  x: number;
  y: number;
  m: THREE.Group;
  h: [number, number, number];
  c: [number, number, number];
  r: [number, number, number];
  q: number;
  d: number;
}

export function PapersWall3D({ tidy }: PapersWall3DProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const goRef = useRef<number>(tidy / 100);
  // true until the visitor moves the slider: the papers settle slowly when the page opens
  const introRef = useRef(true);
  const kickRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (goRef.current !== tidy / 100) introRef.current = false;
    goRef.current = tidy / 100;
    kickRef.current?.();
  }, [tidy]);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let gl: THREE.WebGLRenderer;
    try {
      gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }

    const sc = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, 2, 0.1, 100);
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    gl.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));

    sc.add(new THREE.HemisphereLight("#ffffff", "#c9d6ec", 2.1));
    const sun = new THREE.DirectionalLight("#ffffff", 2.4);
    sun.position.set(-5, 9, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -15,
      right: 15,
      top: 8,
      bottom: -8,
      near: 1,
      far: 34,
    });
    sun.shadow.radius = 5;
    sun.shadow.bias = -0.0008;
    sc.add(sun);

    const wallGeo = new THREE.PlaneGeometry(60, 30);
    const wallMat = new THREE.ShadowMaterial({ color: "#040b22", opacity: 0.42 });
    const wall = new THREE.Mesh(wallGeo, wallMat);
    wall.position.z = -0.35;
    wall.receiveShadow = true;
    sc.add(wall);

    let sd = 7;
    const rnd = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };

    const cols = 24;
    const rows = 5;
    const kinds = [0, 1, 2, 3, 0, 1, 4, 2, 3, 5, 0, 2, 6, 1, 3];

    const geo = new THREE.PlaneGeometry(0.98, 1.28, 6, 8);
    const posAttr = geo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      posAttr.setZ(
        i,
        0.05 * Math.sin(posAttr.getX(i) * 2.4 + 0.6) * Math.cos(posAttr.getY(i) * 1.7),
      );
    }
    geo.computeVertexNormals();

    const backMat = new THREE.MeshStandardMaterial({
      color: "#dfe7f4",
      side: THREE.BackSide,
      roughness: 0.9,
    });
    const textures = [0, 1, 2, 3, 4, 5, 6].map((k) => createPaperTexture(k));
    const frontMats = textures.map(
      (map) =>
        new THREE.MeshStandardMaterial({
          map,
          roughness: 0.75,
          side: THREE.FrontSide,
        }),
    );

    const items: PaperItem[] = [];
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const k = kinds[(x * 7 + y * 4) % 15];
        const m = new THREE.Group();
        const front = new THREE.Mesh(geo, frontMats[k]);
        const back = new THREE.Mesh(geo, backMat);
        front.castShadow = true;
        back.castShadow = true;
        front.receiveShadow = true;
        m.add(front, back);
        sc.add(m);

        const h: [number, number, number] = [
          (x - (cols - 1) / 2) * 1.09,
          (y - (rows - 1) / 2) * 1.4 + 0.25,
          0,
        ];
        items.push({
          k,
          x,
          y,
          m,
          h,
          c: [h[0] + (rnd() - 0.5) * 3.4, (rnd() - 0.5) * 8, 0.4 + rnd() * 4.6],
          r: [(rnd() - 0.5) * 3, (rnd() - 0.5) * 3.4, (rnd() - 0.5) * 5],
          q: rnd() * 6.28,
          d: (x / (cols - 1)) * 0.72 + rnd() * 0.08,
        });
      }
    }

    let span = 20;
    let p = mq.matches ? goRef.current : -0.1;
    let last = performance.now();
    let mx = 0;
    let my = 0;
    let vis = true;
    let raf = 0;

    const size = () => {
      const w = box.offsetWidth;
      const h = box.offsetHeight;
      if (!w || !h) return;
      gl.setSize(w, h, false);
      cam.aspect = w / h;
      const wide = Math.min(20, Math.max(8.6, w / 72));
      const t = Math.tan(Math.PI / 12);
      cam.position.set(0, 0.35, Math.max(wide / 2 / t / cam.aspect, 8.5));
      cam.updateProjectionMatrix();
      span = 2 * t * cam.position.z * cam.aspect;
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    const draw = (t: number) => {
      const still = mq.matches;
      // by elapsed time, so slow and fast screens take equally long
      const dt = Math.min(0.25, Math.max(0, (t - last) / 1000));
      last = t;
      p += (goRef.current - p) * (still ? 1 : 1 - Math.exp(-dt * (introRef.current ? 1.1 : 3.7)));
      const L = 0.5 - span / 2 / 26.2;
      const W = span / 26.2;

      items.forEach((o) => {
        const u = L + W * (1 - (p * 1.5 - 0.25));
        const v = Math.min(1, Math.max(0, (o.x / (cols - 1) + (o.d % 0.08) - u) / (W * 0.24) + 0.5));
        const e = v * v * (3 - 2 * v);
        const inv = 1 - e;
        const f = still ? 0 : t / 1000;
        o.m.position.set(
          o.h[0] * e + o.c[0] * inv + Math.sin(f * 0.5 + o.q) * 0.25 * inv,
          o.h[1] * e + (o.c[1] + Math.sin(f * 0.7 + o.q * 2) * 0.35) * inv,
          o.h[2] * e + o.c[2] * inv,
        );
        o.m.rotation.set(
          (o.r[0] + f * 0.12) * inv,
          (o.r[1] + Math.sin(f * 0.4 + o.q) * 0.5) * inv,
          (o.r[2] + f * 0.08) * inv,
        );
      });

      cam.position.x += (mx * 1.4 - cam.position.x) * 0.04;
      cam.position.y += (0.35 - my * 0.8 - cam.position.y) * 0.04;
      cam.lookAt(cam.position.x * 0.3, 0.1, 0);
      gl.render(sc, cam);
    };

    const loop = (t: number) => {
      draw(t);
      if (vis && !mq.matches) {
        raf = requestAnimationFrame(loop);
      }
    };

    const kick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    kickRef.current = kick;

    const onResize = () => {
      size();
      kick();
    };

    const io = new IntersectionObserver((entries) => {
      vis = entries[0].isIntersecting;
      if (vis) kick();
    });
    io.observe(box);

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove);
    mq.addEventListener("change", kick);
    onResize();

    return () => {
      kickRef.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      mq.removeEventListener("change", kick);
      geo.dispose();
      wallGeo.dispose();
      wallMat.dispose();
      backMat.dispose();
      frontMats.forEach((mat) => mat.dispose());
      textures.forEach((tex) => tex.dispose());
      gl.dispose();
    };
  }, []);

  return (
    <div ref={boxRef} className="papers">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Loose receipts and invoices settling into an ordered wall of accounts"
      />
    </div>
  );
}
