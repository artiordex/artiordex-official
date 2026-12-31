/*
=============================================================================
파일명: studio.ts
경로: apps/src/pages/home/studio.ts
목적: 데이터 레이어, 정밀 기어와 모듈 조립을 하나의 3D 화면에서 재생함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function createStudio(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4, 4, 3, -3, 0.1, 60);
  camera.position.z = 18;
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.03);
  room.dispose();
  pmrem.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 0.87;
  const key = new T.DirectionalLight(0xfffaff, 1.55);
  key.position.set(-6, 7, 2);
  const rim = new T.DirectionalLight(0x93caff, 3.5);
  rim.position.set(4, 2, -4);
  scene.add(key, rim);

  const blue = new T.MeshStandardMaterial({ color: 0x0749fc, roughness: 0.155, metalness: 0.52 });
  const navy = new T.MeshStandardMaterial({ color: 0x071949, roughness: 0.26, metalness: 0.7 });
  const ice = new T.MeshStandardMaterial({ color: 0xe4efff, roughness: 0.21, metalness: 0.7 });
  const chrome = new T.MeshStandardMaterial({ color: 0xabc6f8, roughness: 0.14, metalness: 0.95 });
  const glass = new T.MeshPhysicalMaterial({
    color: 0x68afff,
    metalness: 0.26,
    roughness: 0.09,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: T.DoubleSide,
    clearcoat: 1,
  });
  const glow = new T.MeshBasicMaterial({ color: 0x77e9ff });
  const line = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 });
  const group = () => new T.Group();
  const stack = group(),
    drive = group(),
    cube = group();
  drive.scale.setScalar(1.15);
  stack.scale.setScalar(1.06);
  const objects = [stack, drive, cube];
  scene.add(...objects);
  function mesh(parent: T.Object3D, geo: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const box = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 4, r);
  const plate = box(3.75, 0.18, 3.75, 0.085);
  const edge = box(3.63, 0.021, 0.021, 0.01);
  const layers = [ice, blue, glass, glass].map((mat, i) => {
    const layer = group();
    stack.add(layer);
    mesh(layer, plate, mat);
    for (const side of [-1, 1]) {
      mesh(layer, edge, i === 1 ? glow : line, 0, 0.078, 1.84 * side);
      mesh(layer, edge, i === 1 ? glow : line, 1.84 * side, 0.078).rotation.y = Math.PI / 2;
    }
    const grid = new T.GridHelper(3.54, 12, 0x95dfff, 0xb3e2ff);
    grid.material.transparent = true;
    grid.material.opacity = 0.45;
    grid.position.y = 0.096;
    layer.add(grid);
    return layer;
  });
  const pixel = box(0.095, 0.095, 0.095, 0.012);
  const data = Array.from({ length: 76 }, (_, i) => {
    const x = (((i * 7) % 13) - 6) * 0.295;
    const z = (((i * 17) % 11) - 5) * 0.295;
    const m = mesh(stack, pixel, [blue, glow, ice, blue][i % 4], x, 0, z);
    m.scale.setScalar(i % 5 === 0 ? 1.55 : 0.8);
    return m;
  });

  // 두 기어의 톱니 간격과 맞물림 위상을 동일하게 유지함
  function wheel(teeth: number, material: T.Material, x: number) {
    const rotor = group();
    drive.add(rotor);
    rotor.position.x = x;
    const pitch = teeth * 0.108;
    const profile = new T.Shape();
    for (let i = 0; i < teeth; i++) {
      for (const [phase, delta] of [
        [-0.34, -0.1],
        [-0.16, 0.093],
        [0.16, 0.093],
        [0.34, -0.1],
      ]) {
        const a = ((i + phase) * 2 * Math.PI) / teeth;
        const r = pitch + delta;
        const u = r * Math.cos(a),
          v = r * Math.sin(a);
        if (i === 0 && phase === -0.34) profile.moveTo(u, v);
        else profile.lineTo(u, v);
      }
    }
    profile.closePath();
    const hole = new T.Path();
    hole.absarc(0, 0, pitch * 0.36, 0, Math.PI * 2, true);
    profile.holes.push(hole);
    const geo = new T.ExtrudeGeometry(profile, {
      depth: 0.5,
      bevelSize: 0.018,
      bevelThickness: 0.035,
      bevelSegments: 4,
      curveSegments: 48,
    });
    mesh(rotor, geo, material, 0, 0, -0.25);
    for (const radius of [0.41, 0.65, 0.69]) {
      mesh(
        rotor,
        new T.TorusGeometry(pitch * radius, radius === 0.41 ? 0.042 : 0.009, 12, 96),
        chrome,
        0,
        0,
        0.286,
      );
    }
    const ticks = new T.InstancedMesh(box(0.05, 0.012, 0.008, 0.003), ice, teeth * 3);
    rotor.add(ticks);
    const tick = new T.Object3D();
    for (let i = 0; i < teeth * 3; i++) {
      const a = (i * Math.PI * 2) / (teeth * 3);
      tick.scale.x = i % 3 ? 0.82 : 1.7;
      tick.position.set(pitch * 0.755 * Math.cos(a), pitch * 0.755 * Math.sin(a), 0.286);
      tick.rotation.z = a;
      tick.updateMatrix();
      ticks.setMatrixAt(i, tick.matrix);
    }
    return rotor;
  }
  const large = wheel(16, blue, -1.03),
    small = wheel(11, chrome, 1.93);
  const unit = box(1.01, 1.01, 1.01, 0.083);
  const modules: { m: T.Mesh; x: number; y: number; z: number }[] = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        const mat = y === 0 ? blue : x === z ? ice : x + y + z === 1 ? chrome : y > 0 ? glass : navy;
        const m = mesh(cube, unit, mat);
        modules.push({ m, x, y, z });
      }
  let current = -1;
  function draw(index: number, t: number) {
    if (index !== current) {
      objects.forEach((obj, i) => (obj.visible = i === index));
      current = index;
    }
    if (index === 0) {
      stack.rotation.set(0.44 + 0.04 * Math.sin(t * 0.75), -0.68 + 0.18 * Math.sin(t * 0.52), -0.09);
      layers.forEach((layer, i) => (layer.position.y = (i - 1.5) * (0.78 + 0.09 * Math.sin(t * 1.1))));
      data.forEach((p, i) => {
        const phase = (i * 0.618 + t * 0.24) % 1;
        p.position.y = 1.82 - phase * 2.2;
        p.visible = phase > 0.07;
      });
    } else if (index === 1) {
      drive.rotation.set(-0.46, 0.46 + 0.12 * Math.cos(t * 0.53), 0.59);
      large.rotation.z = t * 0.22;
      small.rotation.z = (-large.rotation.z * 16) / 11;
    } else {
      cube.rotation.set(0.5, -0.72 + t * 0.16, 0);
      modules.forEach(({ m, x, y, z }) => {
        const gap = 1.08 + 0.29 * (1 - Math.cos(t * 1.24)) * 0.5;
        m.position.set(x * gap, y * gap, z * gap);
      });
    }
    renderer.render(scene, camera);
  }
  return {
    draw,
    dispose() {
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.GridHelper) o.geometry.dispose();
        if (o instanceof T.GridHelper) o.material.dispose();
        if (o instanceof T.InstancedMesh) o.dispose();
      });
      [blue, navy, ice, chrome, glass, glow, line].forEach((m) => m.dispose());
      env.dispose();
      renderer.dispose();
    },
  };
}
