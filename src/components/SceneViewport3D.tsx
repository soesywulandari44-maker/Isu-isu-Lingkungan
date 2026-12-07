import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  CameraPreset,
  Hotspot3D,
  Meeting1State,
  Meeting2State,
  Meeting3State,
  Meeting4State,
  Meeting5State,
  MeetingId,
} from '../types/curriculum';
import { InteractiveSceneController, detectSoftwareWebGL } from '../three/sceneUtils';
import { buildMeeting1Scene } from '../three/scenes/meeting1Environment';
import { buildMeeting2Scene } from '../three/scenes/meeting2GlobalWarming';
import { buildMeeting3Scene } from '../three/scenes/meeting3EnergyCrisis';
import { buildMeeting4Scene } from '../three/scenes/meeting4FoodSecurity';
import { buildMeeting5Scene } from '../three/scenes/meeting5PresentationStage';

interface SceneViewport3DProps {
  meetingId: MeetingId;
  cameraPresets: CameraPreset[];
  activePresetId: string;
  onSelectPreset: (presetId: string) => void;
  hotspots: Hotspot3D[];
  activeHotspotId: string | null;
  onSelectHotspot: (hotspotId: string) => void;
  m1State: Meeting1State;
  m2State: Meeting2State;
  m3State: Meeting3State;
  m4State: Meeting4State;
  m5State: Meeting5State;
  inspectedHotspots: string[];
}

const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

export const SceneViewport3D: React.FC<SceneViewport3DProps> = ({
  meetingId,
  cameraPresets,
  activePresetId,
  onSelectPreset,
  hotspots,
  activeHotspotId,
  onSelectHotspot,
  m1State,
  m2State,
  m3State,
  m4State,
  m5State,
  inspectedHotspots,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  // Latest state refs so scene animation loop never resets on UI state updates
  const m1Ref = useRef(m1State);
  const m2Ref = useRef(m2State);
  const m3Ref = useRef(m3State);
  const m4Ref = useRef(m4State);
  const m5Ref = useRef(m5State);
  m1Ref.current = m1State;
  m2Ref.current = m2State;
  m3Ref.current = m3State;
  m4Ref.current = m4State;
  m5Ref.current = m5State;

  const onSelectHotspotRef = useRef(onSelectHotspot);
  onSelectHotspotRef.current = onSelectHotspot;

  // Camera transition target refs
  const camTransitionRef = useRef<{
    active: boolean;
    position: [number, number, number];
    target: [number, number, number];
  }>({
    active: false,
    position: [12, 9, 13],
    target: [0, 1, 0],
  });

  const zoomCommandRef = useRef<((factor: number) => void) | null>(null);
  const sceneControllerRef = useRef<InteractiveSceneController | null>(null);
  const threeCoreRef = useRef<{
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    maxAnisotropy: number;
  } | null>(null);

  // Initialize Three.js WebGLRenderer, Lighting, Environment, and Loop once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height, false);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe6f0ee);
    scene.fog = new THREE.FogExp2(0xe6f0ee, 0.018);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // 3-Point Studio Lighting + Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x78716c, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.5);
    keyLight.position.set(10, 16, 11);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 45;
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 14;
    keyLight.shadow.camera.bottom = -14;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rimLight.position.set(-12, 8, -10);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 120);
    camera.position.set(12, 9, 13);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.5;
    controls.maxDistance = 26;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };

    const cancelPresetTransition = () => {
      camTransitionRef.current.active = false;
    };
    controls.addEventListener('start', cancelPresetTransition);

    zoomCommandRef.current = (factor: number) => {
      cancelPresetTransition();
      const offset = camera.position.clone().sub(controls.target);
      const nextLen = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
      offset.setLength(nextLen);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    };

    const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    threeCoreRef.current = { scene, renderer, camera, controls, maxAnisotropy };

    // Raycasting for mouse & touch tap (ignores orbit drags)
    const raycaster = new THREE.Raycaster();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 8) return;
      const ctrl = sceneControllerRef.current;
      if (!ctrl) return;

      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(ctrl.clickables, true);
      if (hits.length > 0) {
        const hotspotId = hits[0].object.userData.hotspotId as string | undefined;
        if (hotspotId) {
          onSelectHotspotRef.current(hotspotId);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const ctrl = sceneControllerRef.current;
      if (!ctrl) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(ctrl.clickables, true);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    // Clock & Frame Loop with Software WebGL afterDraw pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (camTransitionRef.current.active) {
        const { position, target } = camTransitionRef.current;
        _camTargetPos.set(position[0], position[1], position[2]);
        _camTargetLook.set(target[0], target[1], target[2]);
        const lambda = 6.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camTargetPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camTargetPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camTargetPos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _camTargetLook.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _camTargetLook.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _camTargetLook.z, lambda, dt);

        if (
          camera.position.distanceTo(_camTargetPos) < 0.04 &&
          controls.target.distanceTo(_camTargetLook) < 0.04
        ) {
          camTransitionRef.current.active = false;
        }
      }

      controls.update();
      sceneControllerRef.current?.update(dt, elapsed);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelPresetTransition);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      sceneControllerRef.current?.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Swap 3D scene diorama cleanly when meetingId changes
  useEffect(() => {
    const core = threeCoreRef.current;
    if (!core) return;

    if (sceneControllerRef.current) {
      core.scene.remove(sceneControllerRef.current.root);
      sceneControllerRef.current.dispose();
      sceneControllerRef.current = null;
    }

    let nextCtrl: InteractiveSceneController;
    switch (meetingId) {
      case 1:
        nextCtrl = buildMeeting1Scene(() => m1Ref.current, core.maxAnisotropy);
        break;
      case 2:
        nextCtrl = buildMeeting2Scene(() => m2Ref.current, core.maxAnisotropy);
        break;
      case 3:
        nextCtrl = buildMeeting3Scene(() => m3Ref.current, core.maxAnisotropy);
        break;
      case 4:
        nextCtrl = buildMeeting4Scene(() => m4Ref.current, core.maxAnisotropy);
        break;
      case 5:
        nextCtrl = buildMeeting5Scene(() => m5Ref.current, core.maxAnisotropy);
        break;
    }

    core.scene.background = new THREE.Color(nextCtrl.backgroundHex);
    core.scene.fog = new THREE.FogExp2(nextCtrl.backgroundHex, meetingId === 2 ? 0.012 : 0.018);
    core.scene.add(nextCtrl.root);
    sceneControllerRef.current = nextCtrl;

    // Set initial camera to overview preset
    const overview = cameraPresets[0];
    if (overview) {
      core.camera.position.set(...overview.position);
      core.controls.target.set(...overview.target);
      core.controls.update();
      camTransitionRef.current.active = false;
    }
  }, [meetingId, cameraPresets]);

  // Smoothly animate camera when activePresetId changes
  useEffect(() => {
    const preset = cameraPresets.find((p) => p.id === activePresetId);
    if (!preset) return;
    camTransitionRef.current = {
      active: true,
      position: preset.position,
      target: preset.target,
    };
  }, [activePresetId, cameraPresets]);

  const activeHotspot = hotspots.find((h) => h.id === activeHotspotId) || null;
  const isDarkBg = meetingId === 2;

  return (
    <div className="relative w-full h-full min-h-[340px] lg:min-h-0 overflow-hidden bg-slate-900 select-none">
      {/* Isolated WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full" />

      {contextLost && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-900 text-white p-6 text-center">
          <div className="max-w-sm space-y-2">
            <p className="font-display font-semibold text-base">Tampilan 3D sedang memulihkan konteks grafis</p>
            <p className="text-sm text-slate-300">
              Muat ulang halaman jika pratinjau WebGL perangkat Anda tidak aktif kembali.
            </p>
          </div>
        </div>
      )}

      {/* Top-Left Minimal Spatial Guide & Selected Hotspot Context */}
      <div className="absolute top-3 left-3 right-3 z-10 pointer-events-none flex flex-col gap-2 items-start">
        <div
          className={`pointer-events-auto px-3 py-2 rounded-lg border text-xs flex flex-wrap items-center gap-x-3 gap-y-1 ${
            isDarkBg
              ? 'bg-slate-900/95 border-slate-700 text-slate-200'
              : 'bg-white/95 border-slate-200 text-slate-700'
          }`}
        >
          <span className="font-medium">Seret untuk memutar · Cubit/gulir untuk zoom · Ketuk objek 3D</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular text-teal-700 font-semibold">
            {isDarkBg ? <span className="text-teal-300">Titik diperiksa: {inspectedHotspots.length}/{hotspots.length}</span> : `Titik diperiksa: ${inspectedHotspots.length}/${hotspots.length}`}
          </span>
        </div>

        {activeHotspot && (
          <div
            className={`pointer-events-auto max-w-md px-3.5 py-2.5 rounded-lg border text-xs shadow-sm ${
              isDarkBg
                ? 'bg-slate-900/95 border-slate-700 text-slate-100'
                : 'bg-white/95 border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-display font-semibold text-sm">{activeHotspot.title}</span>
              <span className={`font-medium shrink-0 ${isDarkBg ? 'text-teal-300' : 'text-teal-700'}`}>
                {activeHotspot.subtitle}
              </span>
            </div>
            <p className={`mt-1 leading-relaxed ${isDarkBg ? 'text-slate-300' : 'text-slate-600'}`}>
              {activeHotspot.conceptFocus}
            </p>
            <p className={`mt-1.5 font-mono-tabular text-[11px] ${isDarkBg ? 'text-amber-300' : 'text-amber-800'}`}>
              {activeHotspot.referenceNote}
            </p>
          </div>
        )}
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 max-w-[96%] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className={`px-3 py-1 rounded-t-md border border-b-0 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            isDarkBg
              ? 'bg-slate-900/95 border-slate-700 text-slate-200 hover:bg-slate-800'
              : 'bg-white/95 border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{dockCollapsed ? 'Tampilkan Kontrol Kamera' : 'Sembunyikan Kontrol Kamera'}</span>
        </button>

        {!dockCollapsed && (
          <div
            className={`px-2.5 py-2 rounded-xl border shadow-sm flex flex-wrap items-center justify-center gap-1.5 ${
              isDarkBg
                ? 'bg-slate-900/95 border-slate-700 text-slate-100'
                : 'bg-white/95 border-slate-200 text-slate-800'
            }`}
          >
            {/* Camera Presets */}
            <div className="flex flex-wrap items-center gap-1">
              {cameraPresets.map((preset) => {
                const active = preset.id === activePresetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectPreset(preset.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-700 text-white'
                        : isDarkBg
                        ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className={`h-5 w-px mx-1 hidden sm:block ${isDarkBg ? 'bg-slate-700' : 'bg-slate-200'}`} />

            {/* Zoom & Reset Controls */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Perbesar kamera"
                onClick={() => zoomCommandRef.current?.(0.82)}
                className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border cursor-pointer ${
                  isDarkBg
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Perkecil kamera"
                onClick={() => zoomCommandRef.current?.(1.22)}
                className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border cursor-pointer ${
                  isDarkBg
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Atur ulang sudut pandang"
                onClick={() => onSelectPreset(cameraPresets[0]?.id || 'overview')}
                className={`min-h-[36px] px-2.5 flex items-center gap-1 rounded-lg border text-xs font-medium whitespace-nowrap cursor-pointer ${
                  isDarkBg
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
