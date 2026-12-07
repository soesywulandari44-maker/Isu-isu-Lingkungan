import * as THREE from 'three';
import { Meeting3State } from '../../types/curriculum';
import {
  InteractiveSceneController,
  createContactShadowPlane,
  createSolarPanelTexture,
  createTerrainTexture,
  disposeGroup,
  tagHotspot,
} from '../sceneUtils';

const _lampColor = new THREE.Color();

export function buildMeeting3Scene(
  getState: () => Meeting3State,
  maxAnisotropy: number
): InteractiveSceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];

  // Ground terrain
  const groundTex = createTerrainTexture('#647c54', '#506443', false, maxAnisotropy);
  groundTex.repeat.set(5, 5);
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(16, 17, 0.8, 48),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.9 })
  );
  ground.position.y = -0.4;
  ground.receiveShadow = true;
  root.add(ground);

  // --- 1. Fossil Power Plant (p3-fossil) ---
  const fossilGroup = new THREE.Group();
  fossilGroup.position.set(-4.5, 0, -1.2);

  const concreteMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.85 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.35, metalness: 0.7 });
  const rustMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.6, metalness: 0.3 });

  const plantBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.5, 2.4), concreteMat);
  plantBase.position.y = 0.75;
  plantBase.castShadow = true;
  plantBase.receiveShadow = true;
  fossilGroup.add(plantBase);

  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 3.2, 16), darkMetalMat);
  stack.position.set(-0.7, 2.6, 0);
  stack.castShadow = true;
  fossilGroup.add(stack);

  // Fuel Reserve Tank (level bar inside transparent outer shell)
  const tankOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 1.4, 20),
    new THREE.MeshPhysicalMaterial({ color: '#cbd5e1', transparent: true, opacity: 0.35, roughness: 0.15 })
  );
  tankOuter.position.set(1.0, 2.1, 0);
  fossilGroup.add(tankOuter);

  const fuelLevelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 1.3, 18), rustMat);
  fuelLevelMesh.position.set(1.0, 2.1, 0);
  fossilGroup.add(fuelLevelMesh);

  // Smoke puffs
  const smokeMat = new THREE.MeshStandardMaterial({
    color: '#475569',
    roughness: 0.95,
    transparent: true,
    opacity: 0.7,
  });
  const smokePuffs: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + i * 0.05, 1), smokeMat);
    puff.position.set(-0.7, 4.3 + i * 0.5, 0);
    fossilGroup.add(puff);
    smokePuffs.push(puff);
  }

  fossilGroup.add(createContactShadowPlane(2.4, 0.35));
  tagHotspot(fossilGroup, 'p3-fossil');
  clickables.push(fossilGroup);
  root.add(fossilGroup);

  // --- 2. Solar & Wind Park (p3-solar-wind) ---
  const renewableGroup = new THREE.Group();
  renewableGroup.position.set(3.2, 0, -1.0);

  // Wind Turbine (3 blades on hub)
  const turbineGroup = new THREE.Group();
  turbineGroup.position.set(1.2, 0, -0.5);
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.18, 4.2, 14),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35, metalness: 0.25 })
  );
  mast.position.y = 2.1;
  mast.castShadow = true;
  turbineGroup.add(mast);

  const nacelle = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.42, 0.8),
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.3, metalness: 0.3 })
  );
  nacelle.position.set(0, 4.25, 0.1);
  turbineGroup.add(nacelle);

  const rotorGroup = new THREE.Group();
  rotorGroup.position.set(0, 4.25, 0.54);
  const bladeMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3, metalness: 0.1 });
  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.55, 0.05), bladeMat);
    blade.position.y = 0.85;
    blade.castShadow = true;
    arm.add(blade);
    rotorGroup.add(arm);
  }
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), darkMetalMat);
  rotorGroup.add(hub);
  turbineGroup.add(rotorGroup);
  renewableGroup.add(turbineGroup);

  // Solar Panel Array (3 tilted frames)
  const solarTex = createSolarPanelTexture(maxAnisotropy);
  const solarMat = new THREE.MeshStandardMaterial({
    map: solarTex,
    roughness: 0.2,
    metalness: 0.55,
  });
  const solarPanels: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const panelUnit = new THREE.Group();
    panelUnit.position.set(-1.6 + i * 1.1, 0, 1.2);
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.7, 8), darkMetalMat);
    stand.position.y = 0.35;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 1.25), solarMat);
    plate.position.y = 0.72;
    plate.rotation.x = 0.42;
    plate.castShadow = true;
    panelUnit.add(stand, plate);
    renewableGroup.add(panelUnit);
    solarPanels.push(panelUnit);
  }

  renewableGroup.add(createContactShadowPlane(2.8, 0.3));
  tagHotspot(renewableGroup, 'p3-solar-wind');
  clickables.push(renewableGroup);
  root.add(renewableGroup);

  // --- 3. Microhydro & Village Houses (p3-hydro) ---
  const hydroVillageGroup = new THREE.Group();
  hydroVillageGroup.position.set(0, 0, 3.6);

  // Stream + Microhydro waterwheel
  const stream = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.1, 1.5),
    new THREE.MeshPhysicalMaterial({ color: '#0ea5e9', roughness: 0.15, transparent: true, opacity: 0.85 })
  );
  stream.position.set(-1.4, 0.06, 0.3);
  hydroVillageGroup.add(stream);

  const hydroWheel = new THREE.Group();
  hydroWheel.position.set(-1.8, 0.55, 0.3);
  const wheelRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.35, 16),
    new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.4, metalness: 0.4 })
  );
  wheelRim.rotation.x = Math.PI / 2;
  hydroWheel.add(wheelRim);
  for (let i = 0; i < 6; i++) {
    const paddle = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 1.25, 0.42),
      new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.4 })
    );
    paddle.rotation.z = (i * Math.PI) / 6;
    hydroWheel.add(paddle);
  }
  hydroVillageGroup.add(hydroWheel);

  // Village Houses with lit/dimmed windows reflecting energy sufficiency
  const windowMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#facc15',
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });
  for (let i = 0; i < 3; i++) {
    const h = new THREE.Group();
    h.position.set(0.8 + i * 1.45, 0, 0);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.85, 1.0),
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.82 })
    );
    body.position.y = 0.42;
    body.castShadow = true;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.85, 0.55, 4),
      new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.65 })
    );
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 1.1;
    roof.castShadow = true;
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 0.06), windowMat);
    win.position.set(0, 0.46, 0.51);
    h.add(body, roof, win);
    hydroVillageGroup.add(h);
  }

  tagHotspot(hydroVillageGroup, 'p3-hydro');
  clickables.push(hydroVillageGroup);
  root.add(hydroVillageGroup);

  const update = (dt: number, elapsed: number) => {
    const s = getState();

    // Effective energy supply calculations
    const fossilOutput = s.fossilShare * 1.0;
    const solarOutput = s.solarShare * (s.sunPotential / 100);
    const windOutput = s.windShare * (s.windPotential / 100);
    const hydroOutput = s.hydroShare * 0.9;

    const totalOutput = fossilOutput + solarOutput + windOutput + hydroOutput;
    const supplyRatio = THREE.MathUtils.clamp(totalOutput / 100, 0, 1.2);

    // Turbine spins proportional to windShare & windPotential
    const spinSpeed = s.windShare > 0 ? 0.5 + (s.windPotential / 100) * 5.0 : 0.05;
    rotorGroup.rotation.z -= dt * spinSpeed;

    // Hydro wheel spins proportional to hydroShare
    const hydroSpin = s.hydroShare > 0 ? 0.8 + (s.hydroShare / 100) * 3.5 : 0.1;
    hydroWheel.rotation.z -= dt * hydroSpin;

    // Fossil fuel level shrinks inversely with fossilShare (more dependence = faster depletion risk)
    const reserveScale = THREE.MathUtils.clamp(1.05 - (s.fossilShare / 100) * 0.72, 0.15, 1.0);
    fuelLevelMesh.scale.y = THREE.MathUtils.lerp(fuelLevelMesh.scale.y, reserveScale, Math.min(1, dt * 4));
    fuelLevelMesh.position.y = 1.45 + fuelLevelMesh.scale.y * 0.65;

    // Smoke puffs proportional to fossilShare
    const smokeIntensity = s.fossilShare / 100;
    smokePuffs.forEach((puff, idx) => {
      puff.visible = smokeIntensity > 0.08;
      const cycle = (elapsed * (0.4 + smokeIntensity * 0.8) + idx * 0.35) % 2.4;
      puff.position.y = 4.2 + cycle * 1.3;
      puff.position.x = -0.7 + Math.sin(elapsed + idx) * 0.15;
      puff.scale.setScalar((0.4 + smokeIntensity * 0.9) * (0.7 + cycle * 0.3));
    });

    // Village window brightness reflects whether energy demand (100 units) is met
    const lampBrightness = supplyRatio >= 0.85 ? 1.15 : supplyRatio >= 0.5 ? 0.45 : 0.08;
    windowMat.emissiveIntensity = THREE.MathUtils.lerp(windowMat.emissiveIntensity, lampBrightness, Math.min(1, dt * 5));
    _lampColor.set(supplyRatio >= 0.85 ? '#fef08a' : '#78716c');
    windowMat.color.lerp(_lampColor, Math.min(1, dt * 5));

    // Solar panel glow subtly shifts with sunPotential
    solarMat.emissiveIntensity = (s.sunPotential / 100) * 0.12;
  };

  return {
    root,
    clickables,
    backgroundHex: 0xe9f1f5,
    update,
    dispose: () => disposeGroup(root),
  };
}
