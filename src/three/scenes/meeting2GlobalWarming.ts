import * as THREE from 'three';
import { Meeting2State } from '../../types/curriculum';
import {
  InteractiveSceneController,
  createEarthTexture,
  createTerrainTexture,
  disposeGroup,
  tagHotspot,
} from '../sceneUtils';

const _atmosColor = new THREE.Color();

export function buildMeeting2Scene(
  getState: () => Meeting2State,
  maxAnisotropy: number
): InteractiveSceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];

  // Deep atmospheric backdrop platform
  const baseTex = createTerrainTexture('#1e293b', '#334155', true, maxAnisotropy);
  baseTex.repeat.set(4, 4);
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(8.5, 9.2, 0.5, 48),
    new THREE.MeshStandardMaterial({ map: baseTex, roughness: 0.75, metalness: 0.2 })
  );
  pedestal.position.y = -3.4;
  pedestal.receiveShadow = true;
  root.add(pedestal);

  // Globe Group (Earth + Polar Ice Cap + Coastal Island)
  const globeGroup = new THREE.Group();
  globeGroup.position.set(0, 0.6, 0);

  const earthTex = createEarthTexture(maxAnisotropy);
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 48, 36),
    new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.65,
      metalness: 0.08,
    })
  );
  earth.castShadow = true;
  earth.receiveShadow = true;
  globeGroup.add(earth);

  // Polar Ice Cap (shrinks dynamically with warming)
  const iceCapGroup = new THREE.Group();
  const iceMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    roughness: 0.35,
    metalness: 0.05,
  });
  const iceCap = new THREE.Mesh(new THREE.SphereGeometry(2.84, 32, 16, 0, Math.PI * 2, 0, 0.52), iceMat);
  iceCapGroup.add(iceCap);
  tagHotspot(iceCapGroup, 'p2-polar');
  clickables.push(iceCapGroup);
  globeGroup.add(iceCapGroup);

  // Greenhouse Atmosphere Shell
  const atmosMat = new THREE.MeshPhysicalMaterial({
    color: '#38bdf8',
    roughness: 0.15,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const atmosShell = new THREE.Mesh(new THREE.SphereGeometry(3.45, 40, 32), atmosMat);
  atmosShell.renderOrder = 5;
  tagHotspot(atmosShell, 'p2-atmosphere');
  clickables.push(atmosShell);
  globeGroup.add(atmosShell);

  root.add(globeGroup);

  // Coastal & Forest Cross-Section Diorama on Orbiting/Front Platform
  const coastGroup = new THREE.Group();
  coastGroup.position.set(-4.2, -2.9, 2.2);

  const landMass = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.7, 2.4),
    new THREE.MeshStandardMaterial({ color: '#65a30d', roughness: 0.85 })
  );
  landMass.position.set(-0.4, 0.35, 0);
  landMass.castShadow = true;
  landMass.receiveShadow = true;
  coastGroup.add(landMass);

  // Coastal houses
  for (let i = 0; i < 3; i++) {
    const h = new THREE.Group();
    h.position.set(0.4, 0.7, -0.6 + i * 0.6);
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.35, 0.4),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.8 })
    );
    b.position.y = 0.17;
    const r = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.25, 4),
      new THREE.MeshStandardMaterial({ color: '#c2410c', roughness: 0.6 })
    );
    r.rotation.y = Math.PI / 4;
    r.position.y = 0.45;
    h.add(b, r);
    coastGroup.add(h);
  }

  // Rising Sea Level Mesh
  const seaLevelMat = new THREE.MeshPhysicalMaterial({
    color: '#0284c7',
    roughness: 0.15,
    transparent: true,
    opacity: 0.82,
  });
  const seaLevel = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.65, 2.8), seaLevelMat);
  seaLevel.position.set(0.7, 0.25, 0);
  coastGroup.add(seaLevel);

  // Forest Trees (scale with forestCover)
  const forestGroup = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.75 });
  const treeMeshes: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) {
    const t = new THREE.Group();
    t.position.set(-1.5 + (i % 2) * 0.55, 0.7, -0.75 + Math.floor(i / 2) * 0.75);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.35, 6), trunkMat);
    tr.position.y = 0.17;
    const cr = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.6, 8), canopyMat);
    cr.position.y = 0.55;
    t.add(tr, cr);
    forestGroup.add(t);
    treeMeshes.push(t);
  }
  coastGroup.add(forestGroup);

  tagHotspot(coastGroup, 'p2-coast');
  clickables.push(coastGroup);
  root.add(coastGroup);

  // Sun Rays & Trapped Infrared Heat Beams
  const sunRayMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  const irRayMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const sunRays: THREE.Mesh[] = [];
  const irRays: THREE.Mesh[] = [];

  for (let i = 0; i < 5; i++) {
    const sRay = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 8), sunRayMat);
    sRay.rotation.z = Math.PI / 4;
    sRay.userData.offset = i * 1.2;
    root.add(sRay);
    sunRays.push(sRay);

    const irRay = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), irRayMat);
    irRay.userData.offset = i * 1.25;
    root.add(irRay);
    irRays.push(irRay);
  }

  const update = (dt: number, elapsed: number) => {
    const s = getState();
    const effectiveEmission =
      s.mitigationStrategy === 'efisiensi_dan_reboisasi'
        ? Math.max(10, s.emissionLevel - 35)
        : s.emissionLevel;
    const effectiveForest =
      s.mitigationStrategy === 'efisiensi_dan_reboisasi'
        ? Math.min(100, s.forestCover + 25)
        : s.forestCover;

    const warmingFactor = THREE.MathUtils.clamp((effectiveEmission - effectiveForest * 0.45) / 100, 0, 1);

    earth.rotation.y += dt * 0.15;

    // Atmosphere opacity & color shift
    atmosMat.opacity = THREE.MathUtils.lerp(atmosMat.opacity, 0.15 + warmingFactor * 0.42, Math.min(1, dt * 4));
    _atmosColor.set(warmingFactor > 0.6 ? '#f97316' : warmingFactor > 0.35 ? '#fbbf24' : '#38bdf8');
    atmosMat.color.lerp(_atmosColor, Math.min(1, dt * 4));

    // Polar ice cap shrinks when warmingFactor rises
    const targetIceScale = 1.0 - warmingFactor * 0.58;
    iceCapGroup.scale.setScalar(THREE.MathUtils.lerp(iceCapGroup.scale.x, targetIceScale, Math.min(1, dt * 4)));

    // Sea level rises on coastal diorama
    const targetSeaY = 0.18 + warmingFactor * 0.42;
    seaLevel.position.y = THREE.MathUtils.lerp(seaLevel.position.y, targetSeaY, Math.min(1, dt * 4));

    // Forest tree visibility based on forestCover
    const visibleTrees = Math.max(1, Math.round((effectiveForest / 100) * treeMeshes.length));
    treeMeshes.forEach((t, idx) => {
      const targetS = idx < visibleTrees ? 1 : 0.01;
      t.scale.setScalar(THREE.MathUtils.lerp(t.scale.x, targetS, Math.min(1, dt * 5)));
      t.visible = t.scale.x > 0.05;
    });

    // Sun incoming rays
    sunRays.forEach((ray, i) => {
      const cycle = ((elapsed * 0.9 + ray.userData.offset) % 3) / 3;
      const dist = 6.2 - cycle * 3.1;
      ray.position.set(dist, 0.6 + dist * 0.55 + (i - 2) * 0.35, (i % 2 === 0 ? 0.6 : -0.6));
    });

    // Trapped IR rays bouncing inside atmosphere proportional to warmingFactor
    const activeIr = Math.max(1, Math.round(warmingFactor * irRays.length));
    irRays.forEach((ray, i) => {
      ray.visible = i < activeIr;
      const bounce = Math.abs(Math.sin(elapsed * 2.1 + ray.userData.offset));
      const angle = (i - 2) * 0.45;
      const r = 2.95 + bounce * 0.48;
      ray.position.set(Math.sin(angle) * r, 0.6 + Math.cos(angle) * r * 0.65, 1.3);
      ray.rotation.z = -angle;
    });
  };

  return {
    root,
    clickables,
    backgroundHex: 0x0f172a,
    update,
    dispose: () => disposeGroup(root),
  };
}
