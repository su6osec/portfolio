import { useEffect, useRef, useState } from 'react';

// Real-time 3D Muse (modelled + animated in Blender, exported as GLB).
// Autoplays — no click, no cursor following. Muse just does its own
// things: idle, walk, notes, music, focus, waking, making something.
const ACTIONS = [
  { clip: 'Idle', label: 'idle', prop: null },
  { clip: 'Walk', label: 'walking', prop: null },
  { clip: 'TakingNotes', label: 'taking notes', prop: 'PropNotes' },
  { clip: 'ListeningMusic', label: 'listening to music', prop: 'PropMusic' },
  { clip: 'Focusing', label: 'focusing', prop: 'PropFocus' },
  { clip: 'Waking', label: 'waking up', prop: 'PropWaking' },
  { clip: 'MakingSomething', label: 'making something', prop: 'PropMaking' },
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
      renderer.toneMappingExposure = 0.92;
      renderer.domElement.setAttribute('aria-label', 'Muse, the AI by Meta — animated 3D avatar');
      renderer.domElement.setAttribute('role', 'img');
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
      camera.position.set(0, 1.42, 5.9);
      camera.lookAt(0, 1.28, 0);

      scene.add(new THREE.HemisphereLight(0xfff6e6, 0x33291d, 0.85));
      const key = new THREE.DirectionalLight(0xfff8ee, 1.7);
      key.position.set(2.5, 4.5, 4.5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffb37a, 1.1);
      rim.position.set(-3.5, 3, -3);
      scene.add(rim);
      const fill = new THREE.DirectionalLight(0xffe9c9, 0.5);
      fill.position.set(-3, 1.2, 4);
      scene.add(fill);
      const under = new THREE.PointLight(0xffd9a8, 1.2, 7);
      under.position.set(0, 0.4, 2.6);
      scene.add(under);

      // soft ground shadow
      const sc = document.createElement('canvas'); sc.width = sc.height = 256;
      const sg = sc.getContext('2d');
      const grad = sg.createRadialGradient(128,128,10,128,128,128);
      grad.addColorStop(0,'rgba(0,0,0,0.52)'); grad.addColorStop(0.55,'rgba(0,0,0,0.28)'); grad.addColorStop(1,'rgba(0,0,0,0)');
      sg.fillStyle = grad; sg.fillRect(0,0,256,256);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 2.5),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }),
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
      const props = ['PropNotes', 'PropMusic', 'PropFocus', 'PropMaking', 'PropWaking'].map((n) => byName[n]).filter(Boolean);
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
      const play = (index) => {
        const spec = ACTIONS[index % ACTIONS.length];
        const next = clips[spec.clip];
        if (!next || next === current) return;
        next.reset().setEffectiveWeight(1).fadeIn(0.45).play();
        if (current) current.fadeOut(0.45);
        current = next;
        props.forEach((p) => { p.visible = p.name === spec.prop; });
        setLabel(spec.label);
      };
      play(0);
      setReady(true);

      const cycle = reduced ? null : window.setInterval(() => {
        if (document.hidden) return;
        actionIndex = (actionIndex + 1) % ACTIONS.length;
        play(actionIndex);
      }, 4600);


      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min(clock.getDelta(), 0.05);
        mixer.update(reduced ? dt * 0.35 : dt);
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        if (cycle) window.clearInterval(cycle);
        ro.disconnect();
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
