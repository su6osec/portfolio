import { useEffect, useRef, useState } from 'react';

// Real-time 3D Muse (modelled + animated in Blender, exported as GLB).
// Autoplays — no click needed. Head/eyes follow the cursor, actions cycle
// (idle, walk, taking notes, listening to music, focusing) and hovering
// the stage cues the music action. Poster image stays as fallback.
const ACTIONS = [
  { clip: 'Idle', label: 'idle', prop: null },
  { clip: 'Walk', label: 'walking', prop: null },
  { clip: 'TakingNotes', label: 'taking notes', prop: 'PropNotes' },
  { clip: 'ListeningMusic', label: 'listening to music', prop: 'PropMusic' },
  { clip: 'Focusing', label: 'focusing', prop: 'PropFocus' },
];

export default function MuseAvatar3D() {
  const mountRef = useRef(null);
  const [label, setLabel] = useState('idle');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    let disposed = false;
    let cleanup = () => {};
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    (async () => {
      const THREE = await import('three');
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.domElement.setAttribute('aria-label', 'Muse, the AI by Meta — animated 3D avatar that follows your cursor');
      renderer.domElement.setAttribute('role', 'img');
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
      camera.position.set(0, 1.35, 5.6);
      camera.lookAt(0, 1.18, 0);

      scene.add(new THREE.HemisphereLight(0xfff4e0, 0x2a2118, 1.15));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(2.5, 4, 4);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xff5a2a, 0.9);
      rim.position.set(-3.5, 2, -2.5);
      scene.add(rim);
      const fill = new THREE.DirectionalLight(0xffe9c9, 0.55);
      fill.position.set(-2.5, 1, 4);
      scene.add(fill);

      // soft ground shadow
      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(1.05, 40),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38 }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.015;
      shadow.scale.set(1, 0.55, 1);
      scene.add(shadow);

      const resize = () => {
        const w = mount.clientWidth || 350;
        const h = mount.clientHeight || w;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      const gltf = await new GLTFLoader().loadAsync('/muse-avatar.glb');
      if (disposed) { renderer.dispose(); return; }
      const model = gltf.scene;
      model.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; } });
      scene.add(model);

      const byName = {};
      model.traverse((o) => { byName[o.name] = o; });
      const props = ['PropNotes', 'PropMusic', 'PropFocus'].map((n) => byName[n]).filter(Boolean);
      props.forEach((p) => { p.visible = false; p.scale.setScalar(1); });

      const mixer = new THREE.AnimationMixer(model);
      const clips = {};
      gltf.animations.forEach((clip) => {
        const action = mixer.clipAction(clip);
        action.setLoop(THREE.LoopRepeat, Infinity);
        clips[clip.name] = action;
      });

      let current = null;
      let actionIndex = 0;
      let hoverMusic = false;
      const play = (index) => {
        const spec = ACTIONS[index % ACTIONS.length];
        const next = clips[spec.clip];
        if (!next || next === current) return;
        next.reset().setEffectiveWeight(1).fadeIn(0.45).play();
        if (current) current.fadeOut(0.45);
        current = next;
        props.forEach((p) => { p.visible = p.name === spec.prop; });
        // Poses Blender exported as constants (stripped channels) — set directly.
        if (byName.ArmL) byName.ArmL.rotation.x = spec.prop ? -0.85 : 0;
        if (byName.EyeL && byName.EyeR) {
          const s = spec.clip === 'ListeningMusic' ? 0.55 : 1;
          byName.EyeL.scale.y = s; byName.EyeR.scale.y = s;
        }
        setLabel(spec.label);
      };
      play(0);
      setReady(true);

      const cycle = reduced ? null : window.setInterval(() => {
        if (hoverMusic || document.hidden) return;
        actionIndex = (actionIndex + 1) % ACTIONS.length;
        play(actionIndex);
      }, 4600);

      // Cursor follow: head turns toward pointer, eyes lead slightly.
      const target = { x: 0, y: 0 };
      const look = { x: 0, y: 0 };
      const onPointer = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        target.x = THREE.MathUtils.clamp(nx, -1, 1);
        target.y = THREE.MathUtils.clamp(ny, -1, 1);
      };
      window.addEventListener('pointermove', onPointer, { passive: true });
      const onEnter = () => { hoverMusic = true; play(3); };
      const onLeave = () => { hoverMusic = false; play(actionIndex); };
      mount.addEventListener('pointerenter', onEnter);
      mount.addEventListener('pointerleave', onLeave);

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min(clock.getDelta(), 0.05);
        mixer.update(reduced ? dt * 0.35 : dt);
        look.x += (target.x - look.x) * 0.06;
        look.y += (target.y - look.y) * 0.06;
        if (byName.Head) {
          byName.Head.rotation.y += look.x * 0.42;
          byName.Head.rotation.x += look.y * 0.20;
        }
        if (byName.EyeL && byName.EyeR) {
          byName.EyeL.position.x = -0.27 + look.x * 0.035;
          byName.EyeR.position.x = 0.27 + look.x * 0.035;
        }
        model.rotation.y = look.x * 0.10;
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        if (cycle) window.clearInterval(cycle);
        ro.disconnect();
        window.removeEventListener('pointermove', onPointer);
        mount.removeEventListener('pointerenter', onEnter);
        mount.removeEventListener('pointerleave', onLeave);
        mixer.stopAllAction();
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => { /* poster fallback remains visible */ });

    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div className={`muse3d${ready ? ' is-ready' : ''}`} ref={mountRef}>
      <img
        className="muse3d-poster"
        src="/muse-avatar-poster.webp"
        alt="Muse, the AI by Meta"
        width="480" height="480"
        fetchPriority="high"
      />
      <span className="muse3d-action" aria-hidden="true">{label}</span>
    </div>
  );
}
