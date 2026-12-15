import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { JointPose, KeyframeStage } from '../data/training3dData';

export type CameraPresetId = 'orbit' | 'front' | 'side' | 'rear' | 'footwork';
export type InspectableJointId =
  | 'kneeChamber'
  | 'kickExtension'
  | 'hipLift'
  | 'baseKnee';

export interface ProjectedJointPoint {
  x: number;
  y: number;
  visible: boolean;
}

export interface TelemetrySnapshot {
  kneeChamberDeg: number;
  kickExtensionDeg: number;
  hipLiftDeg: number;
  baseKneeDeg: number;
  chamberAccuracyPct: number;
  extensionAccuracyPct: number;
  strikeHeightMeters: number;
  phaseLabel: 'CHAMBER' | 'EXTENSION' | 'HOLD' | 'READY';
  joints: Record<InspectableJointId, ProjectedJointPoint>;
}

export interface DojangSceneState {
  keyframes: KeyframeStage[];
  progress: number; // 0..1
  playing: boolean;
  speed: number;
  beltHex: string;
  isBlackCollar: boolean;
  showHogu: boolean;
  showTargetPad: boolean;
  showAngleGuides: boolean;
  showTelemetry: boolean;
  inspectedJoint: InspectableJointId;
  targetHeightMeters: number;
  onProgressTick?: (nextProgress: number) => void;
  onTelemetryTick?: (snapshot: TelemetrySnapshot) => void;
  onSelectJoint?: (joint: InspectableJointId) => void;
}

// Module-scoped zero-GC math scratch objects
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _hipW = new THREE.Vector3();
const _kneeW = new THREE.Vector3();
const _ankleW = new THREE.Vector3();
const _leftKneeW = new THREE.Vector3();
const _projVec = new THREE.Vector3();
const _dirThigh = new THREE.Vector3();
const _dirShin = new THREE.Vector3();
const _downAxis = new THREE.Vector3(0, -1, 0);
const _arcNormal = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();
const _interpolatedPose: JointPose = {
  rootY: 0,
  rootZ: 0,
  rootRotY: 0,
  torsoPitch: 0,
  torsoYaw: 0,
  torsoRoll: 0,
  headYaw: 0,
  headPitch: 0,
  leftShoulderPitch: 0,
  leftShoulderRoll: 0,
  leftShoulderYaw: 0,
  leftElbowFlex: 0,
  rightShoulderPitch: 0,
  rightShoulderRoll: 0,
  rightShoulderYaw: 0,
  rightElbowFlex: 0,
  leftHipPitch: 0,
  leftHipRoll: 0,
  leftHipYaw: 0,
  leftKneeFlex: 0,
  leftAnklePitch: 0,
  rightHipPitch: 0,
  rightHipRoll: 0,
  rightHipYaw: 0,
  rightKneeFlex: 0,
  rightAnklePitch: 0,
};

function detectSoftwareGl(): boolean {
  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

function createCompetitionMatTexture(maxAniso: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Outer terracotta boundary mat (#903F00)
    ctx.fillStyle = '#8b3e06';
    ctx.fillRect(0, 0, size, size);

    // Subtle matte EVA surface speckle
    for (let i = 0; i < 6500; i++) {
      const x = (i * 73) % size;
      const y = ((i * 197) + Math.floor(i / 13) * 31) % size;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(x, y, 3, 3);
    }

    // Inner competition 8x8 octagon / square area (Chong Blue #005998)
    const pad = 124;
    ctx.fillStyle = '#065590';
    ctx.fillRect(pad, pad, size - pad * 2, size - pad * 2);

    // Interlocking 1m EVA puzzle mat seams (8x8 grid across 8m arena)
    const cell = size / 8;
    ctx.strokeStyle = 'rgba(10, 22, 34, 0.28)';
    ctx.lineWidth = 2;
    for (let g = 1; g < 8; g++) {
      ctx.beginPath();
      ctx.moveTo(g * cell, 0);
      ctx.lineTo(g * cell, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, g * cell);
      ctx.lineTo(size, g * cell);
      ctx.stroke();
    }

    // Boundary warning line (warm cream)
    ctx.strokeStyle = '#f5eee4';
    ctx.lineWidth = 6;
    ctx.strokeRect(pad, pad, size - pad * 2, size - pad * 2);

    // Subtle Poomsae/Kyorugi center alignment lines
    ctx.strokeStyle = 'rgba(245, 238, 228, 0.28)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.moveTo(size / 2, pad + 18);
    ctx.lineTo(size / 2, size - pad - 18);
    ctx.moveTo(pad + 18, size / 2);
    ctx.lineTo(size - pad - 18, size / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Center Chong/Hong stance marks
    ctx.fillStyle = '#0072c0';
    ctx.fillRect(size / 2 - 44, size / 2 - 58, 88, 12);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(size / 2 - 44, size / 2 + 46, 88, 12);

    // Center emblem ring
    ctx.strokeStyle = 'rgba(252, 249, 244, 0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 118, 0, Math.PI * 2);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  texture.needsUpdate = true;
  return texture;
}

function createHardwoodFloorTexture(maxAniso: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#2d2620';
    ctx.fillRect(0, 0, size, size);
    const plankCount = 10;
    const plankH = size / plankCount;
    for (let i = 0; i < plankCount; i++) {
      const shade = i % 3 === 0 ? '#332b24' : i % 3 === 1 ? '#29221c' : '#2f2721';
      ctx.fillStyle = shade;
      ctx.fillRect(0, i * plankH, size, plankH - 1.5);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, (i + 1) * plankH - 1.5, size, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.anisotropy = maxAniso;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      10,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(8, 11, 16, 0.72)');
    grad.addColorStop(0.55, 'rgba(8, 11, 16, 0.34)');
    grad.addColorStop(1, 'rgba(8, 11, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function samplePoseAtProgress(keyframes: KeyframeStage[], progress: number, out: JointPose) {
  if (keyframes.length === 0) return;
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  let prev = keyframes[0];
  let next = keyframes[keyframes.length - 1];

  for (let i = 0; i < keyframes.length - 1; i++) {
    if (p >= keyframes[i].timeRatio && p <= keyframes[i + 1].timeRatio) {
      prev = keyframes[i];
      next = keyframes[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, next.timeRatio - prev.timeRatio);
  const rawT = THREE.MathUtils.clamp((p - prev.timeRatio) / span, 0, 1);
  // Smooth cubic ease for martial-arts crisp acceleration and lock
  const t = rawT * rawT * (3 - 2 * rawT);

  const keys = Object.keys(out) as (keyof JointPose)[];
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    out[k] = THREE.MathUtils.lerp(prev.pose[k], next.pose[k], t);
  }
}

export class DojangThreeController {
  private container: HTMLElement;
  private isSoftwareGl: boolean;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private resizeObserver: ResizeObserver;
  private frameId = 0;
  private disposed = false;
  private renderBusy = false;
  private renderDirty = false;
  private lastTimestamp = 0;

  // State tracked for render loop
  private state: DojangSceneState;
  private currentPose: JointPose = { ..._interpolatedPose };
  private cameraAnimating = false;

  // Dynamic materials
  private beltMat: THREE.MeshStandardMaterial;
  private collarMat: THREE.MeshStandardMaterial;

  // Rig joint references
  private athleteRoot = new THREE.Group();
  private pelvisGroup = new THREE.Group();
  private torsoGroup = new THREE.Group();
  private headGroup = new THREE.Group();
  private hoguGroup = new THREE.Group();
  private headgearMesh!: THREE.Mesh;

  private leftShoulder = new THREE.Group();
  private leftElbow = new THREE.Group();
  private rightShoulder = new THREE.Group();
  private rightElbow = new THREE.Group();

  private leftHip = new THREE.Group();
  private leftKnee = new THREE.Group();
  private leftAnkle = new THREE.Group();
  private leftSoleMarker = new THREE.Object3D();

  private rightHip = new THREE.Group();
  private rightKnee = new THREE.Group();
  private rightAnkle = new THREE.Group();
  private rightSoleMarker = new THREE.Object3D();

  private targetPadGroup = new THREE.Group();
  private targetZoneMesh!: THREE.Mesh;
  private angleGuidesGroup = new THREE.Group();
  private contactShadowMesh!: THREE.Mesh;

  // 3D Telemetry protractors, bone overlay lines & layer-1 raycast proxies
  private telemetryGroup = new THREE.Group();
  private kneeArcLine!: THREE.Line;
  private kneeArcPositions = new Float32Array(25 * 3);
  private hipArcLine!: THREE.Line;
  private hipArcPositions = new Float32Array(25 * 3);
  private legBoneLine!: THREE.Line;
  private legBonePositions = new Float32Array(3 * 3);
  private jointNodes: Record<InspectableJointId, THREE.Mesh> = {} as Record<
    InspectableJointId,
    THREE.Mesh
  >;
  private jointProxyMeshes: THREE.Mesh[] = [];
  private raycaster = new THREE.Raycaster();
  private lastRaycastMs = 0;
  private lastTelemetryEmitMs = 0;
  private hoveredJoint: InspectableJointId | null = null;
  private onPointerMoveBound: (e: PointerEvent) => void;
  private onPointerDownBound: (e: PointerEvent) => void;

  private disposables: { dispose: () => void }[] = [];

  constructor(container: HTMLElement, initialState: DojangSceneState) {
    this.container = container;
    this.state = { ...initialState };
    this.isSoftwareGl = detectSoftwareGl();

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x161c24);
    this.scene.fog = new THREE.Fog(0x161c24, 9, 25);

    // Mandatory studio environment map on every device
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = envTex;
    this.disposables.push(envTex);
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    this.camera.position.set(2.35, 1.55, 2.75);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.92, 0.15);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 1.65;
    this.controls.maxDistance = 7.2;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.22;
    this.controls.update();

    this.controls.addEventListener('start', () => {
      this.cameraAnimating = false;
    });
    this.controls.addEventListener('change', () => {
      this.requestRender();
    });

    // Studio 3-point warm/cool lighting rig (<= 3 shadow casters)
    const hemi = new THREE.HemisphereLight(0xb2d7f8, 0x3a2b20, 0.95);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.25);
    keyLight.position.set(3.8, 6.2, 4.4);
    keyLight.castShadow = !this.isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -3.8;
    keyLight.shadow.camera.right = 3.8;
    keyLight.shadow.camera.top = 3.8;
    keyLight.shadow.camera.bottom = -3.8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x99efe5, 0.85);
    rimLight.position.set(-3.4, 3.2, -3.8);
    this.scene.add(rimLight);

    // Shared dynamic materials
    this.beltMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialState.beltHex),
      roughness: 0.36,
      metalness: 0.08,
    });
    this.collarMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialState.isBlackCollar ? 0x1c1c19 : 0xf4efe6),
      roughness: 0.72,
      metalness: 0.02,
    });
    this.disposables.push(this.beltMat, this.collarMat);

    this.buildArenaEnvironment();
    this.buildArticulatedAthlete();
    this.buildTargetDummy();
    this.buildAngleGuides();
    this.buildTelemetryVisuals();

    // Initialize starting pose immediately
    samplePoseAtProgress(this.state.keyframes, this.state.progress, this.currentPose);
    this.applyPoseToRig(this.currentPose);
    this.syncVisualFlags();
    this.updateTelemetryAndEmit(true);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    // Layer-1 throttled joint inspection raycasting
    this.raycaster.layers.set(1);
    this.onPointerMoveBound = (e: PointerEvent) => this.handlePointerMove(e);
    this.onPointerDownBound = (e: PointerEvent) => this.handlePointerDown(e);
    this.renderer.domElement.addEventListener('pointermove', this.onPointerMoveBound);
    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDownBound);

    this.resizeObserver = new ResizeObserver(() => {
      if (this.disposed) return;
      const w = Math.max(this.container.clientWidth, 320);
      const h = Math.max(this.container.clientHeight, 320);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.requestRender();
    });
    this.resizeObserver.observe(this.container);

    this.lastTimestamp = performance.now();
    this.requestRender();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private buildArenaEnvironment() {
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();

    // Extended Hardwood Dojang Deck at y = -0.025 (no Z-fighting)
    const woodTex = this.track(createHardwoodFloorTexture(maxAniso));
    const woodGeo = this.track(new THREE.PlaneGeometry(34, 34));
    const woodMat = this.track(
      new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.58,
        metalness: 0.05,
      })
    );
    const woodFloor = new THREE.Mesh(woodGeo, woodMat);
    woodFloor.rotation.x = -Math.PI / 2;
    woodFloor.position.y = -0.025;
    woodFloor.receiveShadow = true;
    this.scene.add(woodFloor);

    // 8m x 8m Competition EVA Mat at y = 0
    const matTex = this.track(createCompetitionMatTexture(maxAniso));
    const matGeo = this.track(new THREE.BoxGeometry(8, 0.04, 8));
    const matMaterial = this.track(
      new THREE.MeshStandardMaterial({
        map: matTex,
        roughness: 0.86,
        metalness: 0.02,
      })
    );
    const matMesh = new THREE.Mesh(matGeo, matMaterial);
    matMesh.position.y = -0.02; // Top surface sits exactly at y = 0
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    // Contact shadow grounding plane right above mat (y = 0.004)
    const shadowTex = this.track(createContactShadowTexture());
    const shadowGeo = this.track(new THREE.PlaneGeometry(1.5, 1.5));
    const shadowMat = this.track(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.45,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    this.contactShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    this.contactShadowMesh.rotation.x = -Math.PI / 2;
    this.contactShadowMesh.position.y = 0.004;
    this.scene.add(this.contactShadowMesh);
  }

  private buildArticulatedAthlete() {
    // Varied PBR materials (>= 0.25 roughness spread across parts)
    const dobokMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xf7f4ec,
        roughness: 0.88,
        metalness: 0.02,
      })
    );
    const skinMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd9a883,
        roughness: 0.62,
        metalness: 0.02,
      })
    );
    const hairMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1b1a18,
        roughness: 0.72,
        metalness: 0.04,
      })
    );
    const chongProtectorMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x005998,
        roughness: 0.28,
        metalness: 0.14,
      })
    );
    const padTrimMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.32,
        metalness: 0.1,
      })
    );

    // Hierarchy: athleteRoot -> pelvisGroup -> torsoGroup -> headGroup / arms
    //                                     \-> leftHip / rightHip
    // Hip center rests at y = 0.90m in neutral stance
    this.athleteRoot.add(this.pelvisGroup);
    this.pelvisGroup.position.set(0, 0.90, 0);

    // 1. Pelvis & Dobok lower skirt overlap
    const pelvisMesh = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.145, 0.155, 0.18, 18)),
      dobokMat
    );
    pelvisMesh.scale.set(1.18, 1, 0.78);
    pelvisMesh.position.y = -0.01;
    pelvisMesh.castShadow = true;
    this.pelvisGroup.add(pelvisMesh);

    const skirtMesh = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.155, 0.195, 0.16, 18)),
      dobokMat
    );
    skirtMesh.scale.set(1.16, 1, 0.82);
    skirtMesh.position.y = -0.10;
    skirtMesh.castShadow = true;
    this.pelvisGroup.add(skirtMesh);

    // Torso pivot at lower waist (y = 0.06 above pelvis center)
    this.torsoGroup.position.set(0, 0.06, 0);
    this.pelvisGroup.add(this.torsoGroup);

    // 2. Torso chest jacket (Dobok upper)
    const chestGeo = this.track(new THREE.CylinderGeometry(0.185, 0.145, 0.42, 20));
    const chestMesh = new THREE.Mesh(chestGeo, dobokMat);
    chestMesh.scale.set(1.18, 1, 0.74);
    chestMesh.position.y = 0.21;
    chestMesh.castShadow = true;
    this.torsoGroup.add(chestMesh);

    // 3. V-neck WT Dobok collar (Left & Right lapel strips)
    const lapelGeo = this.track(new THREE.BoxGeometry(0.036, 0.22, 0.025));
    const leftLapel = new THREE.Mesh(lapelGeo, this.collarMat);
    leftLapel.position.set(0.045, 0.31, 0.125);
    leftLapel.rotation.z = -0.34;
    const rightLapel = new THREE.Mesh(lapelGeo, this.collarMat);
    rightLapel.position.set(-0.045, 0.31, 0.125);
    rightLapel.rotation.z = 0.34;
    this.torsoGroup.add(leftLapel, rightLapel);

    // 4. Belt wrap + knot + dual hanging belt tails
    const beltWrap = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.156, 0.156, 0.045, 22)),
      this.beltMat
    );
    beltWrap.scale.set(1.19, 1, 0.82);
    beltWrap.position.y = 0.015;
    beltWrap.castShadow = true;
    this.torsoGroup.add(beltWrap);

    const beltKnot = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.055, 0.052, 0.05)),
      this.beltMat
    );
    beltKnot.position.set(0, 0.015, 0.142);
    this.torsoGroup.add(beltKnot);

    const beltTailGeo = this.track(new THREE.BoxGeometry(0.036, 0.24, 0.015));
    const tailL = new THREE.Mesh(beltTailGeo, this.beltMat);
    tailL.position.set(0.038, -0.10, 0.142);
    tailL.rotation.z = 0.18;
    const tailR = new THREE.Mesh(beltTailGeo, this.beltMat);
    tailR.position.set(-0.038, -0.10, 0.142);
    tailR.rotation.z = -0.18;
    this.torsoGroup.add(tailL, tailR);

    // 5. Optional Electronic Hogu (Chong Blue Trunk Protector)
    const hoguArmor = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.198, 0.165, 0.34, 20)),
      chongProtectorMat
    );
    hoguArmor.scale.set(1.22, 1, 0.84);
    hoguArmor.position.y = 0.21;
    hoguArmor.castShadow = true;
    this.hoguGroup.add(hoguArmor);

    const hoguTargetRing = new THREE.Mesh(
      this.track(new THREE.RingGeometry(0.045, 0.075, 24)),
      padTrimMat
    );
    hoguTargetRing.position.set(0, 0.21, 0.172);
    this.hoguGroup.add(hoguTargetRing);
    this.torsoGroup.add(this.hoguGroup);

    // 6. Neck & Head + Optional Chong Headgear
    this.headGroup.position.set(0, 0.44, 0);
    this.torsoGroup.add(this.headGroup);

    const neckMesh = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.052, 0.058, 0.08, 14)),
      skinMat
    );
    neckMesh.position.y = 0.03;
    this.headGroup.add(neckMesh);

    const headMesh = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.108, 20, 18)),
      skinMat
    );
    headMesh.scale.set(0.88, 1.08, 0.96);
    headMesh.position.y = 0.15;
    headMesh.castShadow = true;
    this.headGroup.add(headMesh);

    const hairCap = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.111, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58)),
      hairMat
    );
    hairCap.scale.set(0.89, 1.04, 0.98);
    hairCap.position.set(0, 0.16, -0.01);
    hairCap.rotation.x = -0.25;
    this.headGroup.add(hairCap);

    // Nose ridge so facing direction is unmistakable from every camera angle
    const noseMesh = new THREE.Mesh(
      this.track(new THREE.ConeGeometry(0.016, 0.036, 8)),
      skinMat
    );
    noseMesh.rotation.x = Math.PI / 2;
    noseMesh.position.set(0, 0.145, 0.108);
    this.headGroup.add(noseMesh);

    this.headgearMesh = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.125, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.72)),
      chongProtectorMat
    );
    this.headgearMesh.scale.set(0.95, 1.05, 1.05);
    this.headgearMesh.position.set(0, 0.16, -0.01);
    this.headgearMesh.rotation.x = -0.18;
    this.headGroup.add(this.headgearMesh);

    // 7. Helper to build Left/Right Articulated Arms
    const buildArm = (
      sideSign: 1 | -1,
      shoulderGroup: THREE.Group,
      elbowGroup: THREE.Group
    ) => {
      shoulderGroup.position.set(sideSign * 0.235, 0.38, 0);
      this.torsoGroup.add(shoulderGroup);

      const shoulderJoint = new THREE.Mesh(
        this.track(new THREE.SphereGeometry(0.056, 12, 12)),
        dobokMat
      );
      shoulderGroup.add(shoulderJoint);

      const upperArm = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.054, 0.048, 0.25, 14)),
        dobokMat
      );
      upperArm.position.y = -0.13;
      upperArm.castShadow = true;
      shoulderGroup.add(upperArm);

      elbowGroup.position.set(0, -0.26, 0);
      shoulderGroup.add(elbowGroup);

      const forearmSleeve = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.048, 0.038, 0.22, 14)),
        dobokMat
      );
      forearmSleeve.position.y = -0.11;
      forearmSleeve.castShadow = true;
      elbowGroup.add(forearmSleeve);

      // Forearm guard accent
      const guardPad = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.056, 0.14, 0.036)),
        padTrimMat
      );
      guardPad.position.set(sideSign * 0.025, -0.12, 0.02);
      elbowGroup.add(guardPad);

      const fist = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.058, 0.072, 0.058)),
        skinMat
      );
      fist.position.y = -0.245;
      fist.castShadow = true;
      elbowGroup.add(fist);
    };

    buildArm(1, this.leftShoulder, this.leftElbow);
    buildArm(-1, this.rightShoulder, this.rightElbow);

    // 8. Helper to build Left/Right Articulated Legs + Foot Sole Marker
    const buildLeg = (
      sideSign: 1 | -1,
      hipGroup: THREE.Group,
      kneeGroup: THREE.Group,
      ankleGroup: THREE.Group,
      soleMarker: THREE.Object3D
    ) => {
      hipGroup.position.set(sideSign * 0.105, -0.02, 0);
      this.pelvisGroup.add(hipGroup);

      const thigh = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.078, 0.064, 0.41, 16)),
        dobokMat
      );
      thigh.position.y = -0.205;
      thigh.castShadow = true;
      hipGroup.add(thigh);

      kneeGroup.position.set(0, -0.41, 0);
      hipGroup.add(kneeGroup);

      const kneeCap = new THREE.Mesh(
        this.track(new THREE.SphereGeometry(0.064, 12, 12)),
        dobokMat
      );
      kneeGroup.add(kneeCap);

      const shin = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.064, 0.048, 0.40, 16)),
        dobokMat
      );
      shin.position.y = -0.20;
      shin.castShadow = true;
      kneeGroup.add(shin);

      // PSS shin protector band
      const shinPad = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.062, 0.24, 0.04)),
        padTrimMat
      );
      shinPad.position.set(0, -0.19, 0.046);
      kneeGroup.add(shinPad);

      ankleGroup.position.set(0, -0.41, 0);
      kneeGroup.add(ankleGroup);

      // Bare foot / PSS electronic sock
      const footBody = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.082, 0.06, 0.21)),
        skinMat
      );
      footBody.position.set(0, -0.03, 0.055);
      footBody.castShadow = true;
      ankleGroup.add(footBody);

      const instepSock = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.088, 0.036, 0.13)),
        chongProtectorMat
      );
      instepSock.position.set(0, -0.015, 0.055);
      ankleGroup.add(instepSock);

      soleMarker.position.set(0, -0.06, 0.055);
      ankleGroup.add(soleMarker);
    };

    buildLeg(1, this.leftHip, this.leftKnee, this.leftAnkle, this.leftSoleMarker);
    buildLeg(-1, this.rightHip, this.rightKnee, this.rightAnkle, this.rightSoleMarker);

    this.scene.add(this.athleteRoot);
  }

  private buildTargetDummy() {
    // Grounded at y = 0, positioned in front of athlete (+Z = +0.98)
    this.targetPadGroup.position.set(0, 0, 0.98);

    const brushedSteelMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x9aa4b2,
        metalness: 0.88,
        roughness: 0.22,
      })
    );
    const darkRubberMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1c1f24,
        metalness: 0.05,
        roughness: 0.78,
      })
    );
    const hongPadMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x903f00,
        metalness: 0.08,
        roughness: 0.34,
      })
    );
    const ringMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xfcf9f4,
        roughness: 0.4,
        metalness: 0.05,
      })
    );

    const basePlate = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.28, 0.31, 0.08, 28)),
      brushedSteelMat
    );
    basePlate.position.y = 0.04;
    basePlate.castShadow = true;
    basePlate.receiveShadow = true;
    this.targetPadGroup.add(basePlate);

    const lowerCollar = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.065, 0.085, 0.16, 18)),
      darkRubberMat
    );
    lowerCollar.position.y = 0.14;
    this.targetPadGroup.add(lowerCollar);

    const shaft = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.032, 0.036, 1.56, 16)),
      brushedSteelMat
    );
    shaft.position.y = 0.86;
    shaft.castShadow = true;
    this.targetPadGroup.add(shaft);

    // Adjustable Hong Target Body (height updated dynamically per drill)
    const bagGroup = new THREE.Group();
    const bagCylinder = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.18, 0.17, 0.56, 24)),
      hongPadMat
    );
    bagCylinder.castShadow = true;
    bagGroup.add(bagCylinder);

    const strikeCircle = new THREE.Mesh(
      this.track(new THREE.RingGeometry(0.055, 0.085, 24)),
      ringMat
    );
    strikeCircle.rotation.y = Math.PI; // Faces back toward athlete (-Z)
    strikeCircle.position.set(0, 0, -0.184);
    bagGroup.add(strikeCircle);

    bagGroup.position.y = this.state.targetHeightMeters;
    this.targetZoneMesh = bagCylinder;
    this.targetZoneMesh.userData.bagGroup = bagGroup;
    this.targetPadGroup.add(bagGroup);

    this.scene.add(this.targetPadGroup);
  }

  private buildAngleGuides() {
    // Ground stance grid circle & target line at y = 0.008
    const ringGeo = this.track(new THREE.RingGeometry(0.46, 0.485, 48));
    const ringMat = this.track(
      new THREE.MeshBasicMaterial({
        color: 0x99efe5,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    const stanceRing = new THREE.Mesh(ringGeo, ringMat);
    stanceRing.rotation.x = -Math.PI / 2;
    stanceRing.position.y = 0.008;
    this.angleGuidesGroup.add(stanceRing);

    const axisGeo = this.track(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.01, -0.65),
        new THREE.Vector3(0, 0.01, 1.05),
        new THREE.Vector3(-0.65, 0.01, 0),
        new THREE.Vector3(0.65, 0.01, 0),
      ])
    );
    const axisMat = this.track(
      new THREE.LineBasicMaterial({
        color: 0x99efe5,
        transparent: true,
        opacity: 0.55,
      })
    );
    const axisLines = new THREE.LineSegments(axisGeo, axisMat);
    this.angleGuidesGroup.add(axisLines);

    this.scene.add(this.angleGuidesGroup);
  }

  private buildTelemetryVisuals() {
    // 3D Knee & Hip dynamic angle protractor arcs + skeleton bone line
    const kneeArcGeo = this.track(new THREE.BufferGeometry());
    kneeArcGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.kneeArcPositions, 3)
    );
    const kneeArcMat = this.track(
      new THREE.LineBasicMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.95,
        depthTest: false,
      })
    );
    this.kneeArcLine = new THREE.Line(kneeArcGeo, kneeArcMat);
    this.kneeArcLine.renderOrder = 20;
    this.kneeArcLine.frustumCulled = false;
    this.telemetryGroup.add(this.kneeArcLine);

    const hipArcGeo = this.track(new THREE.BufferGeometry());
    hipArcGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.hipArcPositions, 3)
    );
    const hipArcMat = this.track(
      new THREE.LineBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.9,
        depthTest: false,
      })
    );
    this.hipArcLine = new THREE.Line(hipArcGeo, hipArcMat);
    this.hipArcLine.renderOrder = 20;
    this.hipArcLine.frustumCulled = false;
    this.telemetryGroup.add(this.hipArcLine);

    const boneGeo = this.track(new THREE.BufferGeometry());
    boneGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.legBonePositions, 3)
    );
    const boneMat = this.track(
      new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85,
        depthTest: false,
      })
    );
    this.legBoneLine = new THREE.Line(boneGeo, boneMat);
    this.legBoneLine.renderOrder = 19;
    this.legBoneLine.frustumCulled = false;
    this.telemetryGroup.add(this.legBoneLine);

    const nodeGeo = this.track(new THREE.SphereGeometry(0.032, 12, 12));
    const proxyGeo = this.track(new THREE.SphereGeometry(0.11, 10, 10));
    const proxyMat = this.track(new THREE.MeshBasicMaterial({ visible: false }));

    const jointSpecs: { id: InspectableJointId; color: number }[] = [
      { id: 'kneeChamber', color: 0x5eead4 },
      { id: 'kickExtension', color: 0xf97316 },
      { id: 'hipLift', color: 0xfbbf24 },
      { id: 'baseKnee', color: 0x60a5fa },
    ];

    for (const spec of jointSpecs) {
      const mat = this.track(
        new THREE.MeshBasicMaterial({
          color: spec.color,
          depthTest: false,
          transparent: true,
          opacity: 0.95,
        })
      );
      const node = new THREE.Mesh(nodeGeo, mat);
      node.renderOrder = 22;
      this.jointNodes[spec.id] = node;
      this.telemetryGroup.add(node);

      const proxy = new THREE.Mesh(proxyGeo, proxyMat);
      proxy.layers.set(1);
      proxy.userData.jointId = spec.id;
      this.jointProxyMeshes.push(proxy);
      this.telemetryGroup.add(proxy);
    }

    this.scene.add(this.telemetryGroup);
  }

  private writeArcPoints(
    targetBuf: Float32Array,
    center: THREE.Vector3,
    vecFrom: THREE.Vector3,
    vecTo: THREE.Vector3,
    radius: number
  ) {
    _dirThigh.copy(vecFrom).normalize();
    _dirShin.copy(vecTo).normalize();
    const angle = Math.max(0.05, _dirThigh.angleTo(_dirShin));
    _arcNormal.crossVectors(_dirThigh, _dirShin);
    if (_arcNormal.lengthSq() < 1e-6) {
      _arcNormal.set(1, 0, 0);
    } else {
      _arcNormal.normalize();
    }

    const segments = 24;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * angle;
      _projVec.copy(_dirThigh).applyAxisAngle(_arcNormal, a).multiplyScalar(radius).add(center);
      targetBuf[i * 3] = _projVec.x;
      targetBuf[i * 3 + 1] = _projVec.y;
      targetBuf[i * 3 + 2] = _projVec.z;
    }
  }

  private projectToScreen(worldPos: THREE.Vector3): ProjectedJointPoint {
    const w = this.container.clientWidth || 640;
    const h = this.container.clientHeight || 480;
    _projVec.copy(worldPos).project(this.camera);
    return {
      x: ((_projVec.x + 1) * 0.5) * w,
      y: ((-_projVec.y + 1) * 0.5) * h,
      visible: _projVec.z >= -1 && _projVec.z <= 1,
    };
  }

  private updateTelemetryAndEmit(force = false) {
    this.rightHip.getWorldPosition(_hipW);
    this.rightKnee.getWorldPosition(_kneeW);
    this.rightAnkle.getWorldPosition(_ankleW);
    this.leftKnee.getWorldPosition(_leftKneeW);

    // 1. Update 3D skeleton leg vector + joint nodes + proxies
    this.legBonePositions[0] = _hipW.x;
    this.legBonePositions[1] = _hipW.y;
    this.legBonePositions[2] = _hipW.z;
    this.legBonePositions[3] = _kneeW.x;
    this.legBonePositions[4] = _kneeW.y;
    this.legBonePositions[5] = _kneeW.z;
    this.legBonePositions[6] = _ankleW.x;
    this.legBonePositions[7] = _ankleW.y;
    this.legBonePositions[8] = _ankleW.z;
    this.legBoneLine.geometry.attributes.position.needsUpdate = true;

    this.jointNodes.hipLift.position.copy(_hipW);
    this.jointNodes.kneeChamber.position.copy(_kneeW);
    this.jointNodes.kickExtension.position.copy(_ankleW);
    this.jointNodes.baseKnee.position.copy(_leftKneeW);

    const activeJoint = this.hoveredJoint ?? this.state.inspectedJoint;
    (Object.keys(this.jointNodes) as InspectableJointId[]).forEach((id) => {
      const scale = id === activeJoint ? 1.55 : 1.0;
      this.jointNodes[id].scale.setScalar(scale);
    });

    if (this.jointProxyMeshes.length === 4) {
      this.jointProxyMeshes[0].position.copy(_kneeW);
      this.jointProxyMeshes[1].position.copy(_ankleW);
      this.jointProxyMeshes[2].position.copy(_hipW);
      this.jointProxyMeshes[3].position.copy(_leftKneeW);
    }

    // 2. Write 3D knee protractor arc (thigh back -> shin vector)
    _vecA.subVectors(_hipW, _kneeW);
    _vecB.subVectors(_ankleW, _kneeW);
    this.writeArcPoints(this.kneeArcPositions, _kneeW, _vecA, _vecB, 0.16);
    this.kneeArcLine.geometry.attributes.position.needsUpdate = true;

    // 3. Write 3D hip flexion arc (plumb down -> thigh vector)
    _vecB.subVectors(_kneeW, _hipW);
    this.writeArcPoints(this.hipArcPositions, _hipW, _downAxis, _vecB, 0.19);
    this.hipArcLine.geometry.attributes.position.needsUpdate = true;

    // 4. Compute exact kinematic angles & chamber/extension accuracy
    const kneeFlexRad = Math.abs(this.currentPose.rightKneeFlex);
    const kneeInteriorDeg = THREE.MathUtils.clamp(
      Math.round(180 - THREE.MathUtils.radToDeg(kneeFlexRad)),
      35,
      179
    );
    const hipLiftDeg = THREE.MathUtils.clamp(
      Math.round(THREE.MathUtils.radToDeg(_downAxis.angleTo(_vecB.normalize()))),
      0,
      165
    );
    const baseKneeDeg = THREE.MathUtils.clamp(
      Math.round(180 - THREE.MathUtils.radToDeg(Math.abs(this.currentPose.leftKneeFlex))),
      75,
      179
    );

    const p = this.state.progress;
    const isChambering = kneeInteriorDeg <= 105 && hipLiftDeg >= 30;
    const isExtending = p >= 0.48 && p <= 0.82 && kneeInteriorDeg >= 135;
    const phaseLabel: TelemetrySnapshot['phaseLabel'] = isExtending
      ? 'EXTENSION'
      : isChambering
        ? 'CHAMBER'
        : hipLiftDeg >= 25
          ? 'HOLD'
          : 'READY';

    // Chamber accuracy rewards tight knee fold (< 85 deg) + high thigh lift
    const foldScore = THREE.MathUtils.clamp(100 - Math.max(0, kneeInteriorDeg - 72) * 0.72, 42, 100);
    const liftScore = THREE.MathUtils.clamp(55 + hipLiftDeg * 0.45, 55, 100);
    const chamberAccuracyPct = Math.round(foldScore * 0.6 + liftScore * 0.4);

    // Extension accuracy rewards near-full snap (172-177 deg) & ankle height near drill target
    const snapErr = Math.abs(kneeInteriorDeg - 174);
    const snapScore = THREE.MathUtils.clamp(100 - snapErr * 0.85, 38, 100);
    const heightDiff = Math.abs(_ankleW.y - this.state.targetHeightMeters);
    const heightScore = THREE.MathUtils.clamp(100 - heightDiff * 68, 45, 100);
    const extensionAccuracyPct = Math.round(snapScore * 0.65 + heightScore * 0.35);

    const now = performance.now();
    if (force || now - this.lastTelemetryEmitMs >= 32) {
      this.lastTelemetryEmitMs = now;
      this.state.onTelemetryTick?.({
        kneeChamberDeg: kneeInteriorDeg,
        kickExtensionDeg: kneeInteriorDeg,
        hipLiftDeg,
        baseKneeDeg,
        chamberAccuracyPct,
        extensionAccuracyPct,
        strikeHeightMeters: Number(_ankleW.y.toFixed(2)),
        phaseLabel,
        joints: {
          kneeChamber: this.projectToScreen(_kneeW),
          kickExtension: this.projectToScreen(_ankleW),
          hipLift: this.projectToScreen(_hipW),
          baseKnee: this.projectToScreen(_leftKneeW),
        },
      });
    }
  }

  private handlePointerMove(e: PointerEvent) {
    if (!this.state.showTelemetry) return;
    const now = performance.now();
    if (now - this.lastRaycastMs < 48) return; // Throttled pointer raycast
    this.lastRaycastMs = now;

    const rect = this.renderer.domElement.getBoundingClientRect();
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(_pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.jointProxyMeshes, false);

    const nextHover =
      hits.length > 0
        ? (hits[0].object.userData.jointId as InspectableJointId)
        : null;
    if (nextHover !== this.hoveredJoint) {
      this.hoveredJoint = nextHover;
      this.renderer.domElement.style.cursor = nextHover ? 'pointer' : '';
      this.requestRender();
    }
  }

  private handlePointerDown(e: PointerEvent) {
    if (!this.state.showTelemetry) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(_pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.jointProxyMeshes, false);
    if (hits.length > 0) {
      const jointId = hits[0].object.userData.jointId as InspectableJointId;
      this.state.onSelectJoint?.(jointId);
      this.requestRender();
    }
  }

  private applyPoseToRig(p: JointPose) {
    // Root horizontal & rotation
    this.athleteRoot.position.z = p.rootZ;
    this.athleteRoot.rotation.y = p.rootRotY;

    // Pelvis height
    this.pelvisGroup.position.y = 0.90 + p.rootY;

    // Torso & Head
    this.torsoGroup.rotation.set(p.torsoPitch, p.torsoYaw, p.torsoRoll);
    this.headGroup.rotation.set(p.headPitch, p.headYaw, 0);

    // Arms (negative X pitch swings forward +Z)
    this.leftShoulder.rotation.set(-p.leftShoulderPitch, p.leftShoulderYaw, p.leftShoulderRoll);
    this.leftElbow.rotation.set(-p.leftElbowFlex, 0, 0);

    this.rightShoulder.rotation.set(-p.rightShoulderPitch, p.rightShoulderYaw, p.rightShoulderRoll);
    this.rightElbow.rotation.set(-p.rightElbowFlex, 0, 0);

    // Legs (negative X pitch swings forward +Z; positive kneeFlex bends shin backward)
    this.leftHip.rotation.set(-p.leftHipPitch, p.leftHipYaw, p.leftHipRoll);
    this.leftKnee.rotation.set(p.leftKneeFlex, 0, 0);
    this.leftAnkle.rotation.set(p.leftAnklePitch, 0, 0);

    this.rightHip.rotation.set(-p.rightHipPitch, p.rightHipYaw, p.rightHipRoll);
    this.rightKnee.rotation.set(p.rightKneeFlex, 0, 0);
    this.rightAnkle.rotation.set(p.rightAnklePitch, 0, 0);

    // Exact floor grounding: measure lowest foot sole in world space and offset athleteRoot.y
    this.athleteRoot.position.y = 0;
    this.athleteRoot.updateMatrixWorld(true);
    this.leftSoleMarker.getWorldPosition(_vecA);
    this.rightSoleMarker.getWorldPosition(_vecB);
    const lowestSoleY = Math.min(_vecA.y, _vecB.y);
    if (lowestSoleY < 0 || lowestSoleY > 0.005) {
      this.athleteRoot.position.y = Math.max(-0.02, -lowestSoleY);
    }

    // Keep contact shadow beneath athlete center of mass
    this.contactShadowMesh.position.x = this.athleteRoot.position.x;
    this.contactShadowMesh.position.z = this.athleteRoot.position.z;
  }

  private syncVisualFlags() {
    this.beltMat.color.set(this.state.beltHex);
    this.collarMat.color.set(this.state.isBlackCollar ? 0x1c1c19 : 0xf4efe6);
    this.hoguGroup.visible = this.state.showHogu;
    this.headgearMesh.visible = this.state.showHogu;
    this.targetPadGroup.visible = this.state.showTargetPad;
    this.angleGuidesGroup.visible = this.state.showAngleGuides;
    this.telemetryGroup.visible = this.state.showTelemetry;
    const bagGroup = this.targetZoneMesh.userData.bagGroup as THREE.Group | undefined;
    if (bagGroup) {
      bagGroup.position.y = this.state.targetHeightMeters;
    }
  }

  public updateState(next: Partial<DojangSceneState>) {
    const prevKeyframes = this.state.keyframes;
    Object.assign(this.state, next);
    this.syncVisualFlags();

    // If switched drill, reset smoothed transition smoothly via requestRender
    if (next.keyframes && next.keyframes !== prevKeyframes) {
      this.lastTimestamp = performance.now();
    }
    this.requestRender();
  }

  public setCameraPreset(preset: CameraPresetId) {
    switch (preset) {
      case 'front':
        _camGoalPos.set(0.15, 1.38, 3.05);
        _camGoalTarget.set(0, 0.96, 0.15);
        break;
      case 'side':
        _camGoalPos.set(3.05, 1.35, 0.3);
        _camGoalTarget.set(0, 0.96, 0.2);
        break;
      case 'rear':
        _camGoalPos.set(-0.2, 1.48, -2.9);
        _camGoalTarget.set(0, 0.96, 0.1);
        break;
      case 'footwork':
        _camGoalPos.set(1.65, 2.85, 1.85);
        _camGoalTarget.set(0, 0.35, 0.18);
        break;
      case 'orbit':
      default:
        _camGoalPos.set(2.35, 1.55, 2.75);
        _camGoalTarget.set(0, 0.92, 0.15);
        break;
    }
    this.cameraAnimating = true;
    this.requestRender();
  }

  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (status === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private requestRender() {
    if (this.disposed) return;
    if (this.renderBusy) {
      this.renderDirty = true;
      return;
    }
    this.renderBusy = true;

    this.frameId = requestAnimationFrame((now) => {
      if (this.disposed) return;
      this.renderDirty = false;

      const rawDt = (now - this.lastTimestamp) / 1000;
      this.lastTimestamp = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.06);

      let keepLooping = false;

      // Advance playback progress if playing
      if (this.state.playing) {
        const cycleDurationSec = 2.6;
        const nextP = (this.state.progress + (dt * this.state.speed) / cycleDurationSec) % 1;
        this.state.progress = nextP;
        this.state.onProgressTick?.(nextP);
        keepLooping = true;
      }

      // Compute target pose and smoothly damp joint angles
      samplePoseAtProgress(this.state.keyframes, this.state.progress, _interpolatedPose);
      const keys = Object.keys(this.currentPose) as (keyof JointPose)[];
      let maxDelta = 0;
      const dampLambda = this.state.playing ? 18 : 11;
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const prevVal = this.currentPose[k];
        const nextVal = THREE.MathUtils.damp(prevVal, _interpolatedPose[k], dampLambda, dt);
        this.currentPose[k] = nextVal;
        const diff = Math.abs(_interpolatedPose[k] - nextVal);
        if (diff > maxDelta) maxDelta = diff;
      }
      if (maxDelta > 0.002) {
        keepLooping = true;
      }
      this.applyPoseToRig(this.currentPose);

      // Smoothly damp camera presets when active
      if (this.cameraAnimating) {
        this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _camGoalPos.x, 6.5, dt);
        this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _camGoalPos.y, 6.5, dt);
        this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _camGoalPos.z, 6.5, dt);

        this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, _camGoalTarget.x, 6.5, dt);
        this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, _camGoalTarget.y, 6.5, dt);
        this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, _camGoalTarget.z, 6.5, dt);

        if (
          this.camera.position.distanceTo(_camGoalPos) < 0.015 &&
          this.controls.target.distanceTo(_camGoalTarget) < 0.015
        ) {
          this.camera.position.copy(_camGoalPos);
          this.controls.target.copy(_camGoalTarget);
          this.cameraAnimating = false;
        } else {
          keepLooping = true;
        }
      }

      const controlsChanged = this.controls.update();
      if (controlsChanged && !this.isSoftwareGl) {
        // Keep damping settling smoothly without fighting user
      }

      this.renderer.render(this.scene, this.camera);
      this.updateTelemetryAndEmit(false);

      const finishFrame = () => {
        this.renderBusy = false;
        if (!this.disposed && (this.renderDirty || keepLooping)) {
          this.requestRender();
        }
      };

      if (this.isSoftwareGl) {
        this.afterDraw(finishFrame);
      } else {
        finishFrame();
      }
    });
  }

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    this.renderer.domElement.removeEventListener('pointermove', this.onPointerMoveBound);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDownBound);
    this.controls.dispose();

    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables = [];

    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
