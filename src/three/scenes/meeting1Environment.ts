import * as THREE from 'three';
import { Meeting1State } from '../../types/curriculum';
import {
  InteractiveSceneController,
  createContactShadowPlane,
  createTerrainTexture,
  disposeGroup,
  tagHotspot,
} from '../sceneUtils';

const _targetColor = new THREE.Color();

export function buildMeeting1Scene(
  getState: () => Meeting1State,
  maxAnisotropy: number
): InteractiveSceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];

  // Extended natural terrain platform (no floating box walls)
  const groundTex = createTerrainTexture('#5f8755', '#4b6e44', false, maxAnisotropy);
  groundTex.repeat.set(6, 6);
  const groundGeo = new THREE.CylinderGeometry(16, 17.5, 0.8, 48);
  const groundMat = new THREE.MeshStandardMaterial({
    map: groundTex,
    roughness: 0.92,
    metalness: 0.0,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.y = -0.4;
  ground.receiveShadow = true;
  root.add(ground);

  // River bed & animated water surface
  const riverBedGeo = new THREE.BoxGeometry(28, 0.14, 3.2);
  const riverBedMat = new THREE.MeshStandardMaterial({ color: '#4c3f32', roughness: 0.95 });
  const riverBed = new THREE.Mesh(riverBedGeo, riverBedMat);
  riverBed.position.set(0, 0.02, 0);
  riverBed.receiveShadow = true;
  root.add(riverBed);

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: '#7c5d38',
    roughness: 0.18,
    metalness: 0.05,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.88,
  });
  const waterMesh = new THREE.Mesh(new THREE.BoxGeometry(27.8, 0.12, 2.9), waterMat);
  waterMesh.position.set(0, 0.09, 0);
  root.add(waterMesh);

  // --- ZONE 1: Water Tower & Clean Water Filtration Station (p1-water) ---
  const waterGroup = new THREE.Group();
  waterGroup.position.set(-3.6, 0, 2.6);

  const padMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85, metalness: 0.05 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.38, metalness: 0.72 });
  const tankMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.35, metalness: 0.2 });
  const filterGlowMat = new THREE.MeshStandardMaterial({
    color: '#14b8a6',
    emissive: '#0f766e',
    emissiveIntensity: 0.25,
    roughness: 0.3,
  });

  const basePad = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 2.6), padMat);
  basePad.position.y = 0.1;
  basePad.castShadow = true;
  basePad.receiveShadow = true;
  waterGroup.add(basePad);

  // 4 steel legs
  for (const lx of [-0.75, 0.75]) {
    for (const lz of [-0.6, 0.6]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 10), steelMat);
      leg.position.set(lx, 1.3, lz);
      leg.castShadow = true;
      waterGroup.add(leg);
    }
  }
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.4, 24), tankMat);
  tank.position.set(0, 3.0, 0);
  tank.castShadow = true;
  waterGroup.add(tank);

  const tankCap = new THREE.Mesh(new THREE.ConeGeometry(1.12, 0.45, 24), steelMat);
  tankCap.position.set(0, 3.92, 0);
  tankCap.castShadow = true;
  waterGroup.add(tankCap);

  // Filtration unit beside tower
  const filterHousing = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 0.9), filterGlowMat);
  filterHousing.position.set(1.3, 0.7, 0);
  filterHousing.castShadow = true;
  waterGroup.add(filterHousing);

  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.0, 12), steelMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(0.6, 1.0, 0);
  waterGroup.add(pipe);

  waterGroup.add(createContactShadowPlane(2.2, 0.3));
  tagHotspot(waterGroup, 'p1-water');
  clickables.push(waterGroup);
  root.add(waterGroup);

  // --- ZONE 2: Waste Management (Open Pile vs 3-Bin Sorting Unit) (p1-waste) ---
  const wasteGroup = new THREE.Group();
  wasteGroup.position.set(3.8, 0, 2.6);

  const wastePad = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 2.8), padMat);
  wastePad.position.y = 0.09;
  wastePad.receiveShadow = true;
  wasteGroup.add(wastePad);

  const openPileGroup = new THREE.Group();
  const trashColors = ['#78716c', '#a16207', '#991b1b', '#52525b'];
  for (let i = 0; i < 9; i++) {
    const bag = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.32 + (i % 3) * 0.1, 0),
      new THREE.MeshStandardMaterial({ color: trashColors[i % trashColors.length], roughness: 0.88 })
    );
    bag.position.set(-0.9 + (i % 3) * 0.52, 0.35 + Math.floor(i / 3) * 0.25, -0.5 + (i % 2) * 0.65);
    bag.castShadow = true;
    openPileGroup.add(bag);
  }
  wasteGroup.add(openPileGroup);

  // 3-Bin Sorted Recycling Facility (Organik, Anorganik, Residu)
  const sortedFacility = new THREE.Group();
  const binColors = ['#15803d', '#eab308', '#dc2626'];
  binColors.forEach((col, idx) => {
    const bin = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 1.05, 0.8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.45, metalness: 0.15 })
    );
    bin.position.set(-0.95 + idx * 0.95, 0.7, 0.35);
    bin.castShadow = true;
    sortedFacility.add(bin);

    const lid = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.14, 0.86),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4 })
    );
    lid.position.set(-0.95 + idx * 0.95, 1.28, 0.35);
    sortedFacility.add(lid);
  });
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.12, 1.6),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.5 })
  );
  roof.position.set(0, 1.9, 0.35);
  roof.castShadow = true;
  sortedFacility.add(roof);
  wasteGroup.add(sortedFacility);

  wasteGroup.add(createContactShadowPlane(2.4, 0.3));
  tagHotspot(wasteGroup, 'p1-waste');
  clickables.push(wasteGroup);
  root.add(wasteGroup);

  // --- ZONE 3: Residential House + Stagnant Puddle & Vector Particles (p1-vector) ---
  const houseGroup = new THREE.Group();
  houseGroup.position.set(-0.4, 0, -3.5);

  const wallMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.85 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.65 });
  const houseBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 2.5), wallMat);
  houseBody.position.y = 0.9;
  houseBody.castShadow = true;
  houseBody.receiveShadow = true;
  houseGroup.add(houseBody);

  const roofMesh = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.1, 4), roofMat);
  roofMesh.rotation.y = Math.PI / 4;
  roofMesh.position.y = 2.35;
  roofMesh.castShadow = true;
  houseGroup.add(roofMesh);

  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 1.2, 0.1),
    new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.7 })
  );
  door.position.set(0, 0.6, 1.27);
  houseGroup.add(door);

  // Puddle & vector particles in front of house
  const puddleMat = new THREE.MeshStandardMaterial({
    color: '#6b705c',
    roughness: 0.2,
    transparent: true,
    opacity: 0.9,
  });
  const puddle = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 24), puddleMat);
  puddle.position.set(2.3, 0.03, 0.8);
  houseGroup.add(puddle);

  const vectorGroup = new THREE.Group();
  vectorGroup.position.set(2.3, 0.6, 0.8);
  const vectorGeo = new THREE.SphereGeometry(0.06, 8, 8);
  const vectorMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    emissive: '#ef4444',
    emissiveIntensity: 0.6,
  });
  const vectorDots: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const dot = new THREE.Mesh(vectorGeo, vectorMat);
    dot.userData.phase = i * 0.7;
    dot.userData.radius = 0.35 + (i % 4) * 0.22;
    vectorGroup.add(dot);
    vectorDots.push(dot);
  }
  houseGroup.add(vectorGroup);

  houseGroup.add(createContactShadowPlane(2.6, 0.3));
  tagHotspot(houseGroup, 'p1-vector');
  clickables.push(houseGroup);
  root.add(houseGroup);

  // Surrounding trees for natural outdoor perimeter
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6b4423', roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#2f6e3a', roughness: 0.8 });
  const treePositions = [
    [-7.5, -5.5],
    [7.2, -5.2],
    [-8.2, 5.2],
    [8.0, 5.4],
  ];
  for (const [tx, tz] of treePositions) {
    const tree = new THREE.Group();
    tree.position.set(tx, 0, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.4, 8), trunkMat);
    trunk.position.y = 0.7;
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), leafMat);
    crown.position.y = 2.0;
    crown.castShadow = true;
    tree.add(trunk, crown);
    root.add(tree);
  }

  // River pollutant particles
  const pollutantMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.8 });
  const pollutants: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.18), pollutantMat);
    p.position.set(-12 + i * 1.6, 0.16, ((i % 5) - 2) * 0.45);
    root.add(p);
    pollutants.push(p);
  }

  const update = (dt: number, elapsed: number) => {
    const s = getState();
    const cleanWater = s.waterProtection === 'filtrasi_terlindung' && s.wasteSystem === 'terpilah';
    const partialWater = s.waterProtection === 'filtrasi_terlindung' || s.wasteSystem === 'terpilah';

    const waterColorHex = cleanWater ? '#0ea5e9' : partialWater ? '#4d7c78' : '#7c5d38';
    _targetColor.set(waterColorHex);
    waterMat.color.lerp(_targetColor, Math.min(1, dt * 4));

    filterGlowMat.emissiveIntensity = s.waterProtection === 'filtrasi_terlindung' ? 0.65 : 0.1;

    // Waste toggle visibility / scale
    const pileScale = s.wasteSystem === 'terbuka' ? 1 : 0.01;
    openPileGroup.scale.setScalar(THREE.MathUtils.lerp(openPileGroup.scale.x, pileScale, Math.min(1, dt * 6)));
    openPileGroup.visible = openPileGroup.scale.x > 0.05;

    const sortedScale = s.wasteSystem === 'terpilah' ? 1 : 0.35;
    sortedFacility.scale.y = THREE.MathUtils.lerp(sortedFacility.scale.y, sortedScale, Math.min(1, dt * 6));

    // Puddle & vector animation
    const vectorActive = s.drainageSanitation === 'genangan_dibiarkan';
    const targetPuddleScale = vectorActive ? 1 : 0.05;
    puddle.scale.x = THREE.MathUtils.lerp(puddle.scale.x, targetPuddleScale, Math.min(1, dt * 5));
    puddle.scale.z = puddle.scale.x;
    puddle.visible = puddle.scale.x > 0.08;

    vectorGroup.visible = vectorActive || s.wasteSystem === 'terbuka';
    const activeCount = (vectorActive ? 10 : 0) + (s.wasteSystem === 'terbuka' ? 4 : 0);
    vectorDots.forEach((dot, idx) => {
      dot.visible = idx < activeCount;
      const ph = dot.userData.phase + elapsed * 2.2;
      const r = dot.userData.radius;
      dot.position.set(Math.cos(ph) * r, Math.sin(ph * 1.6) * 0.25, Math.sin(ph) * r);
    });

    // Pollutants drift downstream
    const showPollutants = s.wasteSystem === 'terbuka' || s.waterProtection === 'tidak_terlindung';
    pollutants.forEach((p, idx) => {
      p.visible = showPollutants && (s.wasteSystem === 'terbuka' || idx % 2 === 0);
      p.position.x += dt * 1.4;
      if (p.position.x > 13) p.position.x = -13;
      p.rotation.y += dt * 0.8;
    });
  };

  return {
    root,
    clickables,
    backgroundHex: 0xe6f0ee,
    update,
    dispose: () => disposeGroup(root),
  };
}
