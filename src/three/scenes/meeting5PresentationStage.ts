import * as THREE from 'three';
import { Meeting5State } from '../../types/curriculum';
import {
  InteractiveSceneController,
  createContactShadowPlane,
  createSignBoardTexture,
  createTerrainTexture,
  disposeGroup,
  tagHotspot,
} from '../sceneUtils';

export function buildMeeting5Scene(
  getState: () => Meeting5State,
  maxAnisotropy: number
): InteractiveSceneController {
  const root = new THREE.Group();
  const clickables: THREE.Object3D[] = [];

  // Exhibition Hall Floor
  const floorTex = createTerrainTexture('#e2e8f0', '#cbd5e1', true, maxAnisotropy);
  floorTex.repeat.set(6, 6);
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(14, 14.5, 0.5, 48),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.75, metalness: 0.05 })
  );
  floor.position.y = -0.25;
  floor.receiveShadow = true;
  root.add(floor);

  // Exhibition Stage Platform
  const stage = new THREE.Mesh(
    new THREE.BoxGeometry(10.5, 0.32, 5.2),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5, metalness: 0.2 })
  );
  stage.position.set(0, 0.16, 0);
  stage.receiveShadow = true;
  root.add(stage);

  // Backdrop Banner Arch
  const woodMat = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.65 });
  for (const px of [-4.6, 4.6]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.8, 0.28), woodMat);
    pillar.position.set(px, 2.2, -2.0);
    pillar.castShadow = true;
    root.add(pillar);
  }
  const headerBoard = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 1.15, 0.22),
    new THREE.MeshStandardMaterial({
      map: createSignBoardTexture('Pameran Proyek Pangan Lokal', 'Solusi Pengolahan Komoditas Pertanian'),
      roughness: 0.4,
    })
  );
  headerBoard.position.set(0, 3.7, -2.0);
  headerBoard.castShadow = true;
  root.add(headerBoard);

  // Helper to build a glass showcase pedestal
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#e0f2fe',
    roughness: 0.1,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  const pedestalMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.55 });
  const highlightRingMat1 = new THREE.MeshStandardMaterial({
    color: '#0d9488',
    emissive: '#0d9488',
    emissiveIntensity: 0.2,
  });
  const highlightRingMat2 = highlightRingMat1.clone();
  const highlightRingMat3 = highlightRingMat1.clone();

  // --- 1. Showcase 1: Raw Local Commodity (p5-raw) ---
  const rawGroup = new THREE.Group();
  rawGroup.position.set(-3.0, 0.32, 0.2);

  const ped1 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.0, 1.5), pedestalMat);
  ped1.position.y = 0.5;
  ped1.castShadow = true;
  const ring1 = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.1, 1.56), highlightRingMat1);
  ring1.position.y = 1.02;
  const case1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 1.3), glassMat);
  case1.position.y = 1.6;
  case1.renderOrder = 4;

  // Raw tubers/grains cluster inside showcase 1
  const rawItemMat = new THREE.MeshStandardMaterial({ color: '#a16207', roughness: 0.8 });
  for (let i = 0; i < 4; i++) {
    const tuber = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), rawItemMat);
    tuber.scale.set(1.4, 0.85, 0.9);
    tuber.position.set(-0.28 + (i % 2) * 0.52, 1.26 + Math.floor(i / 2) * 0.22, -0.15 + (i % 2) * 0.3);
    rawGroup.add(tuber);
  }
  rawGroup.add(ped1, ring1, case1, createContactShadowPlane(1.4, 0.25));
  tagHotspot(rawGroup, 'p5-raw');
  clickables.push(rawGroup);
  root.add(rawGroup);

  // --- 2. Showcase 2: Processing Apparatus (p5-process) ---
  const processGroup = new THREE.Group();
  processGroup.position.set(0, 0.32, 0.2);

  const ped2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 1.5), pedestalMat);
  ped2.position.y = 0.5;
  ped2.castShadow = true;
  const ring2 = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.1, 1.56), highlightRingMat2);
  ring2.position.y = 1.02;
  const case2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.15, 1.3), glassMat);
  case2.position.y = 1.62;
  case2.renderOrder = 4;

  // Processing drum + mixer inside showcase 2
  const steelMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.25, metalness: 0.8 });
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.65, 20), steelMat);
  drum.position.set(0, 1.42, 0);
  const rotor = new THREE.Mesh(
    new THREE.TorusGeometry(0.25, 0.05, 8, 20),
    new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.3, metalness: 0.5 })
  );
  rotor.position.set(0, 1.85, 0);
  processGroup.add(ped2, ring2, case2, drum, rotor, createContactShadowPlane(1.4, 0.25));
  tagHotspot(processGroup, 'p5-process');
  clickables.push(processGroup);
  root.add(processGroup);

  // --- 3. Showcase 3: Final Packaged Product (p5-product) ---
  const productGroup = new THREE.Group();
  productGroup.position.set(3.0, 0.32, 0.2);

  const ped3 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.0, 1.5), pedestalMat);
  ped3.position.y = 0.5;
  ped3.castShadow = true;
  const ring3 = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.1, 1.56), highlightRingMat3);
  ring3.position.y = 1.02;
  const case3 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 1.3), glassMat);
  case3.position.y = 1.6;
  case3.renderOrder = 4;

  // Eco-packaged finished products
  const packMat = new THREE.MeshStandardMaterial({ color: '#059669', roughness: 0.42 });
  const labelMat = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.5 });
  for (let i = 0; i < 2; i++) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, 0.32), packMat);
    box.position.set(-0.28 + i * 0.56, 1.42, 0);
    const label = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.25, 0.34), labelMat);
    label.position.set(-0.28 + i * 0.56, 1.46, 0);
    productGroup.add(box, label);
  }

  productGroup.add(ped3, ring3, case3, createContactShadowPlane(1.4, 0.25));
  tagHotspot(productGroup, 'p5-product');
  clickables.push(productGroup);
  root.add(productGroup);

  const update = (dt: number, elapsed: number) => {
    const s = getState();
    rotor.rotation.y += dt * 1.8;
    rotor.rotation.x = Math.sin(elapsed * 1.4) * 0.25;

    highlightRingMat1.emissiveIntensity = s.inspectedShowcase === 'bahan_baku' ? 1.0 : 0.15;
    highlightRingMat2.emissiveIntensity = s.inspectedShowcase === 'proses_olah' ? 1.0 : 0.15;
    highlightRingMat3.emissiveIntensity = s.inspectedShowcase === 'produk_jadi' ? 1.0 : 0.15;
  };

  return {
    root,
    clickables,
    backgroundHex: 0xf1f5f9,
    update,
    dispose: () => disposeGroup(root),
  };
}
