import * as THREE from 'three';
import { Meeting4State } from '../../types/curriculum';
import {
  InteractiveSceneController,
  createContactShadowPlane,
  createSignBoardTexture,
  createTerrainTexture,
  disposeGroup,
  tagHotspot,
} from '../sceneUtils';

const _soilColor = new THREE.Color();
const _leafColor = new THREE.Color();

export function buildMeeting4Scene(
  getState: () => Meeting4State,
  maxAnisotropy: number
): InteractiveSceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];

  // Ground terrain
  const groundTex = createTerrainTexture('#6b7b4b', '#525f38', false, maxAnisotropy);
  groundTex.repeat.set(5, 5);
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(15.5, 16.5, 0.8, 48),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.92 })
  );
  ground.position.y = -0.4;
  ground.receiveShadow = true;
  root.add(ground);

  // --- 1. Local Crop Plot (p4-crops) ---
  const cropGroup = new THREE.Group();
  cropGroup.position.set(-2.4, 0, -0.4);

  const soilMat = new THREE.MeshStandardMaterial({ color: '#6b4423', roughness: 0.95 });
  const soilBed = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.28, 4.2), soilMat);
  soilBed.position.y = 0.14;
  soilBed.receiveShadow = true;
  cropGroup.add(soilBed);

  const leafMat = new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.65 });
  const stalkMat = new THREE.MeshStandardMaterial({ color: '#65a30d', roughness: 0.75 });
  const plantClusters: THREE.Group[] = [];

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const plant = new THREE.Group();
      plant.position.set(-1.55 + col * 1.05, 0.28, -1.2 + row * 1.2);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.95, 8), stalkMat);
      stem.position.y = 0.48;
      stem.castShadow = true;
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 1), leafMat);
      crown.position.y = 0.95;
      crown.castShadow = true;
      const fruit = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 10, 10),
        new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.45 })
      );
      fruit.position.set(0.18, 0.72, 0.12);
      plant.add(stem, crown, fruit);
      cropGroup.add(plant);
      plantClusters.push(plant);
    }
  }

  cropGroup.add(createContactShadowPlane(3.2, 0.3));
  tagHotspot(cropGroup, 'p4-crops');
  clickables.push(cropGroup);
  root.add(cropGroup);

  // --- 2. Irrigation Tower & Organic Compost House (p4-compost) ---
  const infraGroup = new THREE.Group();
  infraGroup.position.set(3.1, 0, -1.5);

  const metalMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.35, metalness: 0.65 });
  const waterTank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.75, 1.3, 20),
    new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.3, metalness: 0.2 })
  );
  waterTank.position.set(-0.9, 2.2, 0);
  waterTank.castShadow = true;
  infraGroup.add(waterTank);

  const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.7, 8), metalMat);
  leg1.position.set(-1.35, 0.85, 0.35);
  const leg2 = leg1.clone();
  leg2.position.set(-0.45, 0.85, -0.35);
  infraGroup.add(leg1, leg2);

  // Irrigation pipe & water droplets
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 10), metalMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(-2.4, 1.35, 0.8);
  infraGroup.add(pipe);

  const dropMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  const waterDrops: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), dropMat);
    drop.position.set(-3.6 + i * 0.4, 1.2, 0.8);
    infraGroup.add(drop);
    waterDrops.push(drop);
  }

  // Organic Compost Bin
  const compostBin = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.1, 1.4),
    new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.82 })
  );
  compostBin.position.set(1.0, 0.55, 0.2);
  compostBin.castShadow = true;
  const compostHeap = new THREE.Mesh(
    new THREE.ConeGeometry(0.65, 0.55, 12),
    new THREE.MeshStandardMaterial({ color: '#365314', roughness: 0.9 })
  );
  compostHeap.position.set(1.0, 1.25, 0.2);
  infraGroup.add(compostBin, compostHeap);

  infraGroup.add(createContactShadowPlane(2.6, 0.3));
  tagHotspot(infraGroup, 'p4-compost');
  clickables.push(infraGroup);
  root.add(infraGroup);

  // --- 3. Post-Harvest Storage & Sample Prototype Bench (p4-bench) ---
  const benchGroup = new THREE.Group();
  benchGroup.position.set(1.0, 0, 3.4);

  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.14, 1.6),
    new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.55 })
  );
  tableTop.position.y = 0.95;
  tableTop.castShadow = true;
  benchGroup.add(tableTop);

  for (const lx of [-1.45, 1.45]) {
    for (const lz of [-0.6, 0.6]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.92, 0.12), metalMat);
      leg.position.set(lx, 0.46, lz);
      benchGroup.add(leg);
    }
  }

  // Sample jars / processed local commodity crates
  const jarColors = ['#f59e0b', '#10b981', '#eab308'];
  jarColors.forEach((c, idx) => {
    const jar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.48, 14),
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 })
    );
    jar.position.set(-0.9 + idx * 0.75, 1.26, 0);
    jar.castShadow = true;
    benchGroup.add(jar);
  });

  // Sealed Post-Harvest Storage Silo beside bench
  const storageBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 1.2, 1.1),
    new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.38, metalness: 0.25 })
  );
  storageBox.position.set(2.3, 0.6, 0);
  storageBox.castShadow = true;
  benchGroup.add(storageBox);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 0.85),
    new THREE.MeshBasicMaterial({
      map: createSignBoardTexture('Lab Pangan Lokal', 'Sampel & Pasca-Panen'),
    })
  );
  sign.position.set(0, 1.68, -0.72);
  benchGroup.add(sign);

  benchGroup.add(createContactShadowPlane(2.6, 0.3));
  tagHotspot(benchGroup, 'p4-bench');
  clickables.push(benchGroup);
  root.add(benchGroup);

  const update = (dt: number, elapsed: number) => {
    const s = getState();

    // Crop health depends on irrigation + compost
    const healthScore = (s.irrigationActive ? 0.5 : 0.15) + (s.organicCompostActive ? 0.5 : 0.15);
    const targetScaleY = 0.55 + healthScore * 0.65;

    plantClusters.forEach((p, idx) => {
      const sway = Math.sin(elapsed * 1.8 + idx) * 0.03;
      p.scale.y = THREE.MathUtils.lerp(p.scale.y, targetScaleY, Math.min(1, dt * 4));
      p.rotation.z = sway;
    });

    _soilColor.set(s.irrigationActive ? '#4a3219' : '#8c7258');
    soilMat.color.lerp(_soilColor, Math.min(1, dt * 4));

    _leafColor.set(healthScore > 0.75 ? '#16a34a' : healthScore > 0.45 ? '#84cc16' : '#ca8a04');
    leafMat.color.lerp(_leafColor, Math.min(1, dt * 4));

    // Irrigation water droplets animation
    waterDrops.forEach((drop, idx) => {
      drop.visible = s.irrigationActive;
      const fall = (elapsed * 1.9 + idx * 0.22) % 1.0;
      drop.position.y = 1.25 - fall * 0.95;
    });

    compostHeap.scale.setScalar(s.organicCompostActive ? 1.0 : 0.35);
    storageBox.scale.y = THREE.MathUtils.lerp(
      storageBox.scale.y,
      s.postHarvestStorageActive ? 1.05 : 0.45,
      Math.min(1, dt * 5)
    );
  };

  return {
    root,
    clickables,
    backgroundHex: 0xeef3eb,
    update,
    dispose: () => disposeGroup(root),
  };
}
