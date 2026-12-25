import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/*
 * Muse companion — a soft, plush, onesie-hooded character built entirely
 * from Three.js primitives (no external model to download).
 *
 * It lives in three little moods on a loop:
 *   standing by  -> breathing, blinking, swaying, watching your cursor
 *   working      -> leans in and types on a floating terminal hologram
 *   done         -> a happy hop and a wave
 * Click it and it does a joyful spin-hop. Drag to turn it around a bit.
 */

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const plush = (color) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.96, metalness: 0,
  sheen: 1, sheenRoughness: 0.55, sheenColor: new THREE.Color(0xfff3dd),
});
const mat = (color, roughness = 0.7, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function ellipsoid(r, sx, sy, sz, material) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 36), material);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  return m;
}

function PlushFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" role="img"
      aria-label="A cream plush companion in a hooded onesie, standing and smiling">
      <svg viewBox="0 0 200 220" className="h-[82%] w-auto" aria-hidden="true">
        <circle cx="100" cy="105" r="88" fill="#211c2e" />
        <ellipse cx="58" cy="140" rx="17" ry="34" fill="#efe0c8" transform="rotate(18 58 140)" />
        <ellipse cx="142" cy="140" rx="17" ry="34" fill="#efe0c8" transform="rotate(-18 142 140)" />
        <ellipse cx="100" cy="128" rx="52" ry="62" fill="#f3e7d3" />
        <circle cx="100" cy="72" r="46" fill="#f3e7d3" />
        <ellipse cx="100" cy="76" rx="31" ry="27" fill="#f8e8cb" />
        <circle cx="88" cy="72" r="3.4" fill="#241d16" />
        <circle cx="112" cy="72" r="3.4" fill="#241d16" />
        <ellipse cx="79" cy="83" rx="6" ry="3.6" fill="#f2a7a0" opacity=".65" />
        <ellipse cx="121" cy="83" rx="6" ry="3.6" fill="#f2a7a0" opacity=".65" />
        <path d="M94 83 q6 5 12 0" stroke="#8a5a44" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <ellipse cx="78" cy="196" rx="17" ry="10" fill="#efe0c8" />
        <ellipse cx="122" cy="196" rx="17" ry="10" fill="#efe0c8" />
      </svg>
    </div>
  );
}

const STATUS = {
  standing: '● standing by',
  working: '● working…',
  done: '✓ done — nice!',
};

export default function Hacker3D() {
  const mount = useRef(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState(STATUS.standing);
  const [failed, setFailed] = useState(
    () => typeof matchMedia !== 'undefined'
      && matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const readyRef = useRef(false);
  const statusRef = useRef(STATUS.standing);

  useEffect(() => {
    const el = mount.current;
    if (!el || failed) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setFailed(true));
      return undefined;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute(
      'aria-label',
      'Animated plush Muse companion. It stands by, types on a floating terminal, then waves. Drag to rotate, click for a spin-hop.',
    );
    renderer.domElement.style.cssText =
      'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1.6, 0.1, 100);
    camera.position.set(0, 0.55, 8);
    const dark = () => document.documentElement.dataset.theme === 'dark';

    scene.add(new THREE.AmbientLight(0xfff4e0, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(3, 5, 5); key.castShadow = true; scene.add(key);
    const purple = new THREE.PointLight(0x8b5cf6, 15, 13);
    purple.position.set(-3.4, 2, 4); scene.add(purple);
    const rim = new THREE.PointLight(0xffd9a8, 14, 11);
    rim.position.set(3.4, 3, -2); scene.add(rim);

    const root = new THREE.Group(); scene.add(root);

    /* ---- backdrop disc, like a profile portrait ---- */
    const discMat = mat(0x211c2e, 0.92);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(2.42, 72), discMat);
    disc.position.set(0, 0.18, -1.35); root.add(disc);
    const discRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.42, 0.035, 12, 128),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.8 }),
    );
    discRim.position.copy(disc.position); root.add(discRim);

    /* ---- the plush companion ---- */
    const body = new THREE.Group(); root.add(body);
    const cream = plush(0xf0dcbc);
    const creamDeep = plush(0xe4cda6);
    const faceMat = plush(0xf7e3c0);

    // Pear-shaped onesie torso
    const torso = ellipsoid(1, 1.08, 1.22, 0.88, cream);
    torso.position.y = -0.42; body.add(torso);
    // Soft belly patch
    const belly = ellipsoid(0.72, 0.82, 1.02, 0.42, faceMat);
    belly.position.set(0, -0.62, 0.58); body.add(belly);
    // Front seam: a row of tiny stitched dashes
    for (let i = 0; i < 6; i += 1) {
      const stitch = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.022, 0.07, 4, 8), mat(0xc9a97e, 0.9),
      );
      stitch.position.set(0, 0.28 - i * 0.24, 0.94 - Math.abs(i - 2.5) * 0.045);
      stitch.rotation.x = 0.25;
      body.add(stitch);
    }
    // Little glowing security badge on the chest
    const badge = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14),
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6, emissive: 0x6d28d9, emissiveIntensity: 1.5, roughness: 0.3,
      }),
    );
    badge.position.set(0.42, 0.18, 0.86); body.add(badge);

    /* Head + hood (one group, so it can look around) */
    const headG = new THREE.Group();
    headG.position.set(0, 0.92, 0.05); body.add(headG);
    const hood = ellipsoid(0.94, 1, 1.06, 0.94, cream);
    hood.position.y = 0.12; headG.add(hood);
    // Floppy hood tip
    const tip = ellipsoid(0.3, 0.8, 1.25, 0.8, creamDeep);
    tip.position.set(0.18, 1.08, -0.08); tip.rotation.z = -0.55; headG.add(tip);
    // Hood opening rim around the face
    const hoodRim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.15, 20, 64), creamDeep);
    hoodRim.position.set(0, 0.1, 0.6); hoodRim.scale.set(0.94, 1.04, 1); headG.add(hoodRim);
    // Face
    const face = ellipsoid(0.66, 0.92, 0.84, 0.5, faceMat);
    face.position.set(0, 0.08, 0.62); headG.add(face);
    // Rosy cheeks
    const cheekMat = new THREE.MeshStandardMaterial({
      color: 0xf2a7a0, roughness: 1, transparent: true, opacity: 0.6,
    });
    [-1, 1].forEach((s) => {
      const cheek = ellipsoid(0.13, 1.25, 0.72, 0.35, cheekMat);
      cheek.position.set(s * 0.36, -0.06, 0.9); headG.add(cheek);
    });
    // Eyes (blink + follow the cursor)
    const eyes = [];
    [-1, 1].forEach((s) => {
      const eye = ellipsoid(0.062, 0.82, 1.25, 0.6, mat(0x241d16, 0.35));
      eye.position.set(s * 0.22, 0.16, 0.93); headG.add(eye);
      const spark = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      spark.position.set(s * 0.22 + 0.02, 0.2, 0.99); headG.add(spark);
      eyes.push({ eye, spark, x: s * 0.22 });
    });
    // Tiny smile
    const mouth = new THREE.Mesh(
      new THREE.TorusGeometry(0.09, 0.02, 10, 32, Math.PI), mat(0x8a5a44, 0.7),
    );
    mouth.rotation.z = Math.PI;
    mouth.position.set(0, -0.04, 0.95); headG.add(mouth);

    /* Stubby arms on shoulder pivots */
    function makeArm(side) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.94, 0.3, 0.08);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.58, 8, 24), cream);
      arm.position.y = -0.46; arm.castShadow = true; pivot.add(arm);
      const paw = ellipsoid(0.24, 1, 0.9, 1.05, creamDeep);
      paw.position.y = -0.92; pivot.add(paw);
      body.add(pivot);
      return pivot;
    }
    const armL = makeArm(-1);
    const armR = makeArm(1);

    /* Short legs + feet */
    const feet = [];
    [-1, 1].forEach((s) => {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.3, 8, 24), cream);
      leg.position.set(s * 0.44, -1.5, 0.05); leg.castShadow = true; body.add(leg);
      const foot = ellipsoid(0.3, 1.05, 0.62, 1.35, creamDeep);
      foot.position.set(s * 0.44, -1.72, 0.24); body.add(foot);
      feet.push({ leg, foot, side: s });
    });
    // Round tail, for when it spins
    const tail = ellipsoid(0.3, 1, 1, 1, creamDeep);
    tail.position.set(0, -0.95, -0.82); body.add(tail);

    /* ---- floating terminal hologram (the "working" prop) ---- */
    const terminal = new THREE.Group();
    terminal.position.set(0, -0.82, 1.5);
    terminal.rotation.x = -0.1;
    terminal.scale.setScalar(0.001);
    root.add(terminal);
    const termBody = new THREE.Mesh(
      new RoundedBoxGeometry(1.78, 1.1, 0.07, 4, 0.06), mat(0x171422, 0.4, 0.3),
    );
    terminal.add(termBody);
    const termTex = canvasTex(640, 396, (g, w, h) => {
      g.fillStyle = '#100d1c'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#211a38'; g.fillRect(0, 0, w, 46);
      ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
        g.fillStyle = c; g.beginPath(); g.arc(30 + i * 36, 23, 10, 0, 7); g.fill();
      });
      g.font = '25px monospace';
      [['$ whoami', '#b79cff'], ['su6osec // CTI', '#7ee787'],
        ['> scan --osint', '#f3e7d3'], ['> disclose responsibly', '#b79cff'],
        ['[OK] findings shipped', '#7ee787']].forEach((l, i) => {
        g.fillStyle = l[1]; g.fillText(l[0], 36, 108 + i * 52);
      });
    });
    const termFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.64, 0.98),
      new THREE.MeshBasicMaterial({ map: termTex, transparent: true, opacity: 0.97 }),
    );
    termFace.position.z = 0.045; terminal.add(termFace);
    // Progress bar that fills while it works
    const progress = new THREE.Mesh(
      new THREE.PlaneGeometry(1.44, 0.055),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6 }),
    );
    progress.position.set(0, -0.44, 0.055); terminal.add(progress);
    const termGlow = new THREE.PointLight(0x8b5cf6, 0, 4.5);
    termGlow.position.set(0, -0.6, 2.1); root.add(termGlow);

    // Thought bubbles that rise while it thinks
    const bubbles = [0, 1, 2].map((i) => {
      const b = ellipsoid(0.09 + i * 0.055, 1, 1, 1,
        new THREE.MeshStandardMaterial({
          color: 0xffffff, roughness: 0.4, transparent: true, opacity: 0,
        }));
      b.castShadow = false;
      root.add(b);
      return b;
    });

    /* ---- floating portfolio chips ---- */
    const chips = [];
    function chip(label, sub, x, y, s = 1) {
      const tex = canvasTex(384, 210, (g, w, h) => {
        g.fillStyle = 'rgba(23,19,38,0.94)';
        g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 26); g.fill();
        g.strokeStyle = '#8b5cf6'; g.lineWidth = 5;
        g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 26); g.stroke();
        g.fillStyle = '#f3e7d3'; g.font = 'bold 72px monospace';
        g.fillText(label, 36, 104);
        g.fillStyle = '#b79cff'; g.font = '27px monospace';
        g.fillText(sub, 38, 164);
      });
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(1.28 * s, 0.7 * s),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }),
      );
      m.position.set(x, y, -0.25);
      root.add(m);
      chips.push({ m, x, y, phase: Math.random() * 6.28 });
    }
    chip('</>', 'RECON', -2.75, 1.35);
    chip('⛨', 'DEFEND', 2.75, 1.45, 0.94);
    chip('$_', 'OSINT', -2.9, -0.7, 0.85);
    chip('✓', 'DISCLOSE', 2.9, -0.6, 0.85);

    /* Sparkles, floor rings and a soft shadow */
    const N = 220; const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 8.4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.2 + 0.4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2.6 - 0.5;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const sparkles = new THREE.Points(sparkGeo, new THREE.PointsMaterial({
      color: 0xd9c6ff, size: 0.05, transparent: true, opacity: 0.85,
    }));
    root.add(sparkles);

    const rings = [0, 1].map((i) => {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(1.55 + i * 0.42, 0.02, 10, 128),
        new THREE.MeshBasicMaterial({
          color: i ? 0x8b5cf6 : 0xb79cff, transparent: true, opacity: 0.65 - i * 0.2,
        }),
      );
      r.rotation.x = Math.PI / 2; r.position.y = -1.92; root.add(r);
      return r;
    });
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 64), new THREE.ShadowMaterial({ opacity: 0.2 }),
    );
    floor.rotation.x = -Math.PI / 2; floor.position.y = -1.93;
    floor.receiveShadow = true; root.add(floor);
    const pulse = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.035, 10, 96),
      new THREE.MeshBasicMaterial({ color: 0xffd9a8, transparent: true, opacity: 0 }),
    );
    pulse.rotation.x = Math.PI / 2; pulse.position.y = -1.86; root.add(pulse);

    /* ---- interaction + animation ---- */
    let tx = 0; let ty = 0; let cx = 0; let cy = 0;
    let dragRot = 0; let dragTarget = 0;
    let dragging = false; let lastX = 0; let moved = 0;
    let clickT = 9; let visible = true;
    let work = 0; let doneAmt = 0;

    const onMove = (e) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
      if (dragging) {
        moved += Math.abs(e.clientX - lastX);
        dragTarget = THREE.MathUtils.clamp(
          dragTarget + (e.clientX - lastX) * 0.008, -0.85, 0.85,
        );
        lastX = e.clientX;
      }
    };
    const onDown = (e) => {
      dragging = true; moved = 0; lastX = e.clientX;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onUp = () => {
      if (dragging && moved < 6) clickT = 0; // a tap, not a drag: spin-hop!
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
    };
    addEventListener('pointermove', onMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onDown);
    addEventListener('pointerup', onUp);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const resize = () => {
      const w = el.clientWidth; const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 1.35 ? 9.6 : 8;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    const applyTheme = () => {
      const d = dark();
      discMat.color.set(d ? 0x100e18 : 0x211c2e);
      purple.intensity = d ? 20 : 14;
    };
    applyTheme();
    const mo = new MutationObserver(applyTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const clock = new THREE.Clock();
    let raf;
    const lerp = THREE.MathUtils.lerp;
    // Frame-rate independent easing, so the moods blend the same at any fps.
    const damp = (current, target, rate, dt) =>
      lerp(current, target, 1 - Math.exp(-rate * dt));

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      cx = damp(cx, tx, 3.4, dt);
      cy = damp(cy, ty, 3.4, dt);
      dragRot = damp(dragRot, dragTarget, 5, dt);

      // Mood loop: stand (3.6s) -> work (4.6s) -> done/wave (2.8s)
      const cycle = t % 11;
      const mood = cycle < 3.6 ? 'standing' : cycle < 8.2 ? 'working' : 'done';
      if (statusRef.current !== STATUS[mood]) {
        statusRef.current = STATUS[mood];
        setStatus(STATUS[mood]);
      }
      work = damp(work, mood === 'working' ? 1 : 0, 4.2, dt);
      doneAmt = damp(doneAmt, mood === 'done' ? 1 : 0, 5.5, dt);

      // Click spin-hop
      let hop = 0; let spin = 0; let squash = 0;
      if (clickT < 1) {
        clickT += dt / 0.9;
        const p = Math.min(clickT, 1);
        hop = Math.sin(p * Math.PI) * 0.6;
        spin = (1 - (1 - p) ** 3) * Math.PI * 2;
        squash = Math.sin(p * Math.PI * 2) * 0.08;
        pulse.scale.setScalar(0.7 + p * 2.4);
        pulse.material.opacity = Math.max(0, 0.85 - p * 0.85);
      } else {
        pulse.material.opacity = 0;
      }
      const celebrating = clickT < 1 ? 1 : 0;

      // Breathing, bobbing, leaning toward the cursor / the terminal
      const breathe = Math.sin(t * 2.1) * 0.018;
      body.scale.set(1 - breathe * 0.6 + squash * 0.5, 1 + breathe - squash, 1);
      body.position.y = Math.sin(t * 1.7) * 0.045 + hop
        + doneAmt * Math.abs(Math.sin(t * 5.2)) * 0.09;
      body.rotation.y = cx * 0.22 + dragRot;
      body.rotation.x = cy * 0.05 + work * 0.13;
      body.rotation.z = Math.sin(t * 1.15) * 0.022 * (1 - work) + cx * -0.03;
      root.rotation.y = cx * 0.08 + spin;
      camera.position.x = cx * 0.5;
      camera.position.y = 0.55 - cy * 0.3;
      camera.lookAt(0, 0.05, 0);

      // Head: watches you, looks down to type, tilts happily when done
      headG.rotation.y = cx * 0.55 + dragRot * 0.4;
      headG.rotation.x = cy * 0.26 + work * 0.34 + Math.sin(t * 1.4) * 0.02;
      headG.rotation.z = cx * -0.05 + doneAmt * 0.13;
      headG.position.y = 0.92 + Math.sin(t * 2.1) * 0.02;

      // Eyes: blink, glance, narrow with concentration, soften when done
      const blinking = (t % 3.4) < 0.12 || ((t + 0.55) % 7.3) < 0.1;
      const eyeScaleY = blinking ? 0.12 : 1.25 * (1 - work * 0.3 - doneAmt * 0.35);
      eyes.forEach(({ eye, spark, x }) => {
        eye.scale.y = eyeScaleY;
        eye.position.x = x + cx * 0.04;
        eye.position.y = 0.16 - cy * 0.03 - work * 0.035;
        spark.visible = !blinking;
        spark.position.x = x + 0.02 + cx * 0.04;
        spark.position.y = 0.2 - cy * 0.03 - work * 0.035;
      });
      mouth.scale.setScalar(1 + doneAmt * 0.45 + celebrating * 0.4);

      // Arms: sway while standing, type while working, wave when done
      const sway = Math.sin(t * 1.7) * 0.09;
      const typeL = Math.sin(t * 17) * 0.14;
      const typeR = Math.sin(t * 17 + Math.PI) * 0.14;
      const wave = Math.sin(t * 10) * 0.38;
      const targets = {
        lx: lerp(sway * 0.5, -0.98 + typeL, work),
        lz: lerp(-0.34 - sway, -0.16, work),
        rx: lerp(-sway * 0.5, -0.98 + typeR, work),
        rz: lerp(0.34 + sway, 0.16, work),
      };
      targets.rz = lerp(targets.rz, 2.55 + wave, Math.max(doneAmt, celebrating));
      targets.lz = lerp(targets.lz, -2.55, celebrating);
      targets.rx = lerp(targets.rx, 0, Math.max(doneAmt, celebrating));
      const armRate = work > 0.4 ? 26 : 8;
      armL.rotation.x = damp(armL.rotation.x, targets.lx, armRate, dt);
      armL.rotation.z = damp(armL.rotation.z, targets.lz, 8, dt);
      armR.rotation.x = damp(armR.rotation.x, targets.rx, armRate, dt);
      armR.rotation.z = damp(armR.rotation.z, targets.rz, 8, dt);

      // Feet tap along while it stands; tuck in while it hops
      feet.forEach(({ foot, side }) => {
        foot.position.y = -1.72
          + Math.max(0, Math.sin(t * 3.4 + (side > 0 ? Math.PI : 0))) * 0.035 * (1 - work)
          + hop * 0.25;
        foot.rotation.x = -hop * 0.5;
      });
      badge.rotation.y = t * 1.6;
      badge.material.emissiveIntensity = 1.2 + work * 1.6 + doneAmt * 1.2
        + Math.sin(t * 3) * 0.3;

      // Terminal hologram pops in to work, progress fills, then it fades
      const termScale = Math.max(0.001, work * 1.12);
      terminal.scale.setScalar(termScale);
      terminal.position.y = -0.82 + Math.sin(t * 2.2) * 0.04;
      terminal.rotation.y = cx * 0.18 + dragRot * 0.5;
      const progressP = mood === 'working' ? (cycle - 3.6) / 4.6 : (mood === 'done' ? 1 : 0);
      progress.scale.x = Math.max(0.001, progressP);
      progress.position.x = -0.72 + 0.72 * progressP;
      termGlow.intensity = work * (6 + Math.sin(t * 6) * 1.4);
      bubbles.forEach((b, i) => {
        const rise = ((t * 0.55 + i * 0.33) % 1);
        b.position.set(0.85 + i * 0.24, 1.75 + rise * 0.55, 0.55);
        b.material.opacity = work * 0.75 * (1 - rise);
        b.scale.setScalar(0.7 + rise * 0.6);
      });

      chips.forEach((c) => {
        c.m.position.y = c.y + Math.sin(t * 1.2 + c.phase) * 0.11;
        c.m.position.x = c.x + cx * 0.18 * (c.x < 0 ? -1 : 1);
        c.m.rotation.y = cx * 0.3 + dragRot * 0.4;
        c.m.rotation.z = Math.sin(t * 0.85 + c.phase) * 0.04;
      });
      sparkles.rotation.y = t * 0.03 + cx * 0.18;
      sparkles.position.y = cy * -0.14;
      rings.forEach((r, i) => {
        r.rotation.z = t * (0.14 + i * 0.07) * (i ? -1 : 1);
        const s = 1 + Math.sin(t * 1.9 + i) * 0.02 + work * 0.04;
        r.scale.set(s, s, 1);
      });
      discRim.material.opacity = 0.55 + Math.sin(t * 2) * 0.2 + work * 0.25;
      purple.position.set(cx * 4 - 1.5, 2.1 - cy * 2, 4);

      renderer.render(scene, camera);
      if (!readyRef.current) { readyRef.current = true; setReady(true); }
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerup', onUp);
      io.disconnect(); ro.disconnect(); mo.disconnect();
      renderer.dispose();
      el.removeChild(renderer.domElement);
      scene.traverse((o) => {
        o.geometry?.dispose();
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach((m) => { m?.map?.dispose(); m?.dispose(); });
      });
    };
  }, [failed]);

  if (failed) return <PlushFallback />;

  return (
    <div className="relative h-full w-full" role="img"
      aria-label="Animated plush Muse companion in a cream hooded onesie. It stands by, types on a floating terminal, then waves.">
      {!ready && (
        <div className="absolute inset-0"><PlushFallback /></div>
      )}
      <div ref={mount} className="absolute inset-0" />
      <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest"
        style={{
          borderRadius: 999, padding: '5px 12px', color: '#f3e7d3',
          background: 'rgba(17,16,24,0.58)', backdropFilter: 'blur(4px)',
        }}>
        {status}
      </span>
      <span className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] uppercase tracking-widest opacity-60">
        Move cursor · drag · click me
      </span>
    </div>
  );
}
