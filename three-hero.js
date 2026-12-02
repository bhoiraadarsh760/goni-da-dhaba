/**
 * GONI DA DHABA - 3D HERO WEBGL ENGINE
 * Powered by Three.js
 * Features:
 *  - Procedural Royal Brass Handi with hot butter & garnish
 *  - Glowing Charcoal Ember Bed with dynamic flicker
 *  - Sizzling Tandoor Skewer with charred tikka & veggies
 *  - Highway Spice Galaxy with 3D Star Anise, Cardamom, and Chilies
 *  - Dynamic rising heat embers & steam smoke particles
 *  - 360° Mouse drag orbit & Parallax tracking
 */

(function() {
  'use strict';

  const canvas = document.getElementById('hero-webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') {
    console.warn('Three.js or hero canvas not found.');
    return;
  }

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x08090C, 0.04);

  const container = canvas.parentElement;
  let width = container.clientWidth || 480;
  let height = container.clientHeight || width || 480;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 2.2, 6.6);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Master groups
  const mainStage = new THREE.Group();
  scene.add(mainStage);

  const handiGroup = new THREE.Group();
  const skewerGroup = new THREE.Group();
  const spiceGalaxyGroup = new THREE.Group();

  mainStage.add(handiGroup);
  mainStage.add(skewerGroup);
  mainStage.add(spiceGalaxyGroup);

  // Active scene state: 'handi', 'skewer', 'spices'
  let currentSceneMode = 'handi';
  skewerGroup.visible = false;
  spiceGalaxyGroup.visible = false;

  // ==========================================
  // LIGHTING SETUP
  // ==========================================
  const ambientLight = new THREE.AmbientLight(0xffeedd, 0.9);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffb84d, 2.2);
  keyLight.position.set(4, 6, 4);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff4422, 1.8);
  rimLight.position.set(-5, 3, -3);
  scene.add(rimLight);

  // Tandoor Charcoal Underglow PointLight
  const emberLight = new THREE.PointLight(0xff5500, 3.5, 8);
  emberLight.position.set(0, -0.2, 0);
  scene.add(emberLight);

  // Top simmering soup glow
  const soupGlow = new THREE.PointLight(0xffaa22, 2.0, 4);
  soupGlow.position.set(0, 0.8, 0);
  scene.add(soupGlow);

  // ==========================================
  // PROCEDURAL TEXTURES & MATERIALS
  // ==========================================
  // Brass / Copper Metal Material
  const brassMaterial = new THREE.MeshStandardMaterial({
    color: 0xd49b42,
    metalness: 0.88,
    roughness: 0.25,
    envMapIntensity: 1.5
  });

  const darkIronMaterial = new THREE.MeshStandardMaterial({
    color: 0x222226,
    metalness: 0.9,
    roughness: 0.4
  });

  const tikkaCharredMaterial = new THREE.MeshStandardMaterial({
    color: 0xc44512,
    roughness: 0.85,
    metalness: 0.1
  });

  const capsicumMaterial = new THREE.MeshStandardMaterial({
    color: 0x2e8b57,
    roughness: 0.35,
    metalness: 0.1
  });

  const onionMaterial = new THREE.MeshStandardMaterial({
    color: 0x8b1c4c,
    roughness: 0.45,
    metalness: 0.05
  });

  // ==========================================
  // 1. ROYAL BRASS HANDI & CHARCOAL BED
  // ==========================================
  function createHandi() {
    // Handi Bowl Body (Lathed profile or nested geometries)
    const bowlGeo = new THREE.SphereGeometry(1.3, 36, 24, 0, Math.PI * 2, Math.PI * 0.25, Math.PI * 0.65);
    const bowlMesh = new THREE.Mesh(bowlGeo, brassMaterial);
    bowlMesh.rotation.x = Math.PI;
    bowlMesh.position.y = 0.5;
    handiGroup.add(bowlMesh);

    // Rim / Lip of the Handi
    const rimGeo = new THREE.TorusGeometry(1.08, 0.09, 16, 48);
    const rimMesh = new THREE.Mesh(rimGeo, brassMaterial);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = 0.52;
    handiGroup.add(rimMesh);

    // Outer Hammered Band
    const bandGeo = new THREE.CylinderGeometry(1.28, 1.28, 0.15, 48, 1, true);
    const bandMesh = new THREE.Mesh(bandGeo, brassMaterial);
    bandMesh.position.y = 0.15;
    handiGroup.add(bandMesh);

    // Bottom Base Pedestal Stand
    const standGeo = new THREE.CylinderGeometry(0.85, 0.95, 0.35, 32);
    const standMesh = new THREE.Mesh(standGeo, darkIronMaterial);
    standMesh.position.y = -0.55;
    handiGroup.add(standMesh);

    // Side Brass Handles
    const handleGeo = new THREE.TorusGeometry(0.28, 0.05, 12, 24, Math.PI * 1.3);
    
    const handleL = new THREE.Mesh(handleGeo, brassMaterial);
    handleL.position.set(-1.22, 0.4, 0);
    handleL.rotation.z = Math.PI * 0.85;
    handleL.rotation.y = Math.PI / 2;
    handiGroup.add(handleL);

    const handleR = new THREE.Mesh(handleGeo, brassMaterial);
    handleR.position.set(1.22, 0.4, 0);
    handleR.rotation.z = -Math.PI * 0.85;
    handleR.rotation.y = Math.PI / 2;
    handiGroup.add(handleR);

    // Simmering Curry / Gravy Surface inside
    const soupGeo = new THREE.CircleGeometry(0.98, 36);
    const soupMat = new THREE.MeshStandardMaterial({
      color: 0xc85a17,
      roughness: 0.15,
      metalness: 0.1,
      emissive: 0x4a1804,
      emissiveIntensity: 0.5
    });
    const soupMesh = new THREE.Mesh(soupGeo, soupMat);
    soupMesh.rotation.x = -Math.PI / 2;
    soupMesh.position.y = 0.42;
    handiGroup.add(soupMesh);

    // Dollop of Country Butter (Makhan)
    const butterGeo = new THREE.SphereGeometry(0.22, 16, 12);
    butterGeo.scale(1.2, 0.5, 1);
    const butterMat = new THREE.MeshStandardMaterial({
      color: 0xfffbe6,
      roughness: 0.3,
      metalness: 0.05
    });
    const butter = new THREE.Mesh(butterGeo, butterMat);
    butter.position.set(0.1, 0.48, 0.05);
    handiGroup.add(butter);

    // Coriander & Ginger Julian Garnish Sprinkles
    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.5;
      const radius = 0.25 + Math.random() * 0.45;
      const herbGeo = new THREE.BoxGeometry(0.06, 0.015, 0.14);
      const herbMat = new THREE.MeshStandardMaterial({
        color: (i % 2 === 0) ? 0x228b22 : 0xf4e29f,
        roughness: 0.6
      });
      const herb = new THREE.Mesh(herbGeo, herbMat);
      herb.position.set(Math.cos(angle) * radius, 0.45, Math.sin(angle) * radius);
      herb.rotation.y = Math.random() * Math.PI;
      herb.rotation.z = (Math.random() - 0.5) * 0.2;
      handiGroup.add(herb);
    }

    // Glowing Charcoal Embers beneath handi
    const emberChunksGroup = new THREE.Group();
    for (let i = 0; i < 22; i++) {
      const coalGeo = new THREE.DodecahedronGeometry(0.12 + Math.random() * 0.08, 0);
      const isGlowing = Math.random() > 0.3;
      const coalMat = new THREE.MeshStandardMaterial({
        color: isGlowing ? 0xff2200 : 0x181818,
        emissive: isGlowing ? 0xff4400 : 0x000000,
        emissiveIntensity: isGlowing ? 1.5 + Math.random() : 0,
        roughness: 0.95
      });
      const coal = new THREE.Mesh(coalGeo, coalMat);
      const angle = Math.random() * Math.PI * 2;
      const dist = 0.35 + Math.random() * 0.7;
      coal.position.set(Math.cos(angle) * dist, -0.65 + Math.random() * 0.15, Math.sin(angle) * dist);
      coal.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      emberChunksGroup.add(coal);
    }
    handiGroup.add(emberChunksGroup);
  }

  // ==========================================
  // 2. SIZZLING TANDOORI SKEWERS
  // ==========================================
  function createSkewers() {
    // Skewer 1 & Skewer 2 crossed gracefully
    const skewerData = [
      { rotZ: 0.25, rotX: 0.3, posX: -0.3, posY: 0 },
      { rotZ: -0.35, rotX: -0.2, posX: 0.3, posY: 0.1 }
    ];

    skewerData.forEach((data, sIdx) => {
      const sGroup = new THREE.Group();
      sGroup.position.set(data.posX, data.posY, 0);
      sGroup.rotation.z = data.rotZ;
      sGroup.rotation.x = data.rotX;

      // Metal Rod
      const rodGeo = new THREE.CylinderGeometry(0.035, 0.035, 3.8, 16);
      const rodMesh = new THREE.Mesh(rodGeo, brassMaterial);
      sGroup.add(rodMesh);

      // Skewered Items (Chicken Tikka, Capsicum, Onion, Paneer)
      const itemCount = 7;
      const startY = -1.2;
      const stepY = 0.4;

      for (let i = 0; i < itemCount; i++) {
        const itemY = startY + i * stepY;
        const type = i % 3;

        if (type === 0) {
          // Charred Tandoori Chicken Tikka Piece
          const tikkaGeo = new THREE.DodecahedronGeometry(0.24, 1);
          // slight irregular squish
          tikkaGeo.scale(1.2, 0.9, 1.1);
          const tikkaMesh = new THREE.Mesh(tikkaGeo, tikkaCharredMaterial);
          tikkaMesh.position.y = itemY;
          tikkaMesh.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
          sGroup.add(tikkaMesh);
        } else if (type === 1) {
          // Capsicum Bell Pepper Slice
          const capGeo = new THREE.BoxGeometry(0.42, 0.12, 0.42);
          const capMesh = new THREE.Mesh(capGeo, capsicumMaterial);
          capMesh.position.y = itemY;
          capMesh.rotation.y = Math.random() * 1.5;
          sGroup.add(capMesh);
        } else {
          // Red Onion Chunk
          const onionGeo = new THREE.CylinderGeometry(0.25, 0.28, 0.14, 8);
          const onionMesh = new THREE.Mesh(onionGeo, onionMaterial);
          onionMesh.position.y = itemY;
          onionMesh.rotation.x = 0.2;
          onionMesh.rotation.z = 0.1;
          sGroup.add(onionMesh);
        }
      }

      skewerGroup.add(sGroup);
    });

    // Resting Hot Tandoor Charcoal Ring Base
    const ringGeo = new THREE.TorusGeometry(1.4, 0.18, 16, 40);
    const ringMesh = new THREE.Mesh(ringGeo, darkIronMaterial);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -1.3;
    skewerGroup.add(ringMesh);
  }

  // ==========================================
  // 3. HIGHWAY SPICE GALAXY
  // ==========================================
  const spiceMeshes = [];

  function createStarAnise() {
    const starGroup = new THREE.Group();
    const petalCount = 8;
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const petalGeo = new THREE.ConeGeometry(0.08, 0.32, 5);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x6e3b1c,
        roughness: 0.7,
        metalness: 0.15
      });
      const petal = new THREE.Mesh(petalGeo, mat);
      petal.position.set(Math.cos(angle) * 0.16, 0, Math.sin(angle) * 0.16);
      petal.rotation.z = -Math.PI / 2;
      petal.rotation.y = angle;
      starGroup.add(petal);
    }
    // Center seed bud
    const center = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a2410, roughness: 0.6 })
    );
    starGroup.add(center);
    return starGroup;
  }

  function createCardamom() {
    const podGeo = new THREE.SphereGeometry(0.16, 12, 10);
    podGeo.scale(0.8, 1.8, 0.8);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x5a7d36,
      roughness: 0.5,
      metalness: 0.1
    });
    return new THREE.Mesh(podGeo, mat);
  }

  function createChiliPod() {
    const chiliGroup = new THREE.Group();
    const bodyGeo = new THREE.CylinderGeometry(0.04, 0.1, 0.65, 8);
    const chiliMat = new THREE.MeshStandardMaterial({
      color: 0xb51a1a,
      roughness: 0.3,
      metalness: 0.15
    });
    const body = new THREE.Mesh(bodyGeo, chiliMat);
    body.rotation.z = 0.3;
    chiliGroup.add(body);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.15, 6),
      new THREE.MeshStandardMaterial({ color: 0x3d5225, roughness: 0.6 })
    );
    stem.position.y = 0.35;
    chiliGroup.add(stem);
    return chiliGroup;
  }

  function createSpiceGalaxy() {
    // Generate 36 dynamic floating 3D whole spice objects
    for (let i = 0; i < 36; i++) {
      let spice;
      const type = i % 3;
      if (type === 0) spice = createStarAnise();
      else if (type === 1) spice = createCardamom();
      else spice = createChiliPod();

      const radius = 1.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.8;

      spice.position.set(
        radius * Math.cos(theta) * Math.cos(phi),
        radius * Math.sin(phi),
        radius * Math.sin(theta) * Math.cos(phi)
      );

      spice.userData = {
        orbitRadius: radius,
        angle: theta,
        speed: (0.2 + Math.random() * 0.4) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.03,
          y: (Math.random() - 0.5) * 0.03,
          z: (Math.random() - 0.5) * 0.03
        }
      };

      spiceGalaxyGroup.add(spice);
      spiceMeshes.push(spice);
    }

    // Swirling Golden Turmeric & Mustard Seed Dust (Points Cloud)
    const dustCount = 850;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);

    const colGolden = new THREE.Color(0xf59e0b);
    const colEmber = new THREE.Color(0xef4444);
    const colTurmeric = new THREE.Color(0xfbbf24);

    for (let i = 0; i < dustCount; i++) {
      const r = 0.8 + Math.random() * 3.2;
      const th = Math.random() * Math.PI * 2;
      const ph = (Math.random() - 0.5) * Math.PI;

      dustPos[i * 3] = r * Math.cos(th) * Math.cos(ph);
      dustPos[i * 3 + 1] = r * Math.sin(ph);
      dustPos[i * 3 + 2] = r * Math.sin(th) * Math.cos(ph);

      const chosenCol = Math.random() > 0.6 ? colGolden : (Math.random() > 0.3 ? colTurmeric : colEmber);
      dustColors[i * 3] = chosenCol.r;
      dustColors[i * 3 + 1] = chosenCol.g;
      dustColors[i * 3 + 2] = chosenCol.b;
    }

    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    const dustPoints = new THREE.Points(dustGeo, dustMat);
    spiceGalaxyGroup.add(dustPoints);
    spiceGalaxyGroup.userData.dustPoints = dustPoints;
  }

  // ==========================================
  // 4. REAL-TIME RISING EMBERS & STEAM SMOKE
  // ==========================================
  const emberCount = 180;
  const emberGeo = new THREE.BufferGeometry();
  const emberPos = new Float32Array(emberCount * 3);
  const emberVel = [];

  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 1.8;
    emberPos[i * 3 + 1] = -0.5 + Math.random() * 2.5;
    emberPos[i * 3 + 2] = (Math.random() - 0.5) * 1.8;

    emberVel.push({
      vx: (Math.random() - 0.5) * 0.006,
      vy: 0.012 + Math.random() * 0.018,
      vz: (Math.random() - 0.5) * 0.006,
      baseX: emberPos[i * 3],
      baseZ: emberPos[i * 3 + 2]
    });
  }

  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));

  const emberMat = new THREE.PointsMaterial({
    color: 0xff7722,
    size: 0.065,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
  });

  const emberParticles = new THREE.Points(emberGeo, emberMat);
  scene.add(emberParticles);

  // Soft Steam / Smoke Puffs using Canvas procedural sprite
  function createSteamTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    grad.addColorStop(0.35, 'rgba(230, 200, 180, 0.15)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  const steamCount = 35;
  const steamPuffs = [];
  const steamTex = createSteamTexture();

  for (let i = 0; i < steamCount; i++) {
    const mat = new THREE.SpriteMaterial({
      map: steamTex,
      transparent: true,
      opacity: 0.12 + Math.random() * 0.15,
      blending: THREE.AdditiveBlending,
      rotation: Math.random() * Math.PI * 2
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(0.6, 0.6, 0.6);
    sprite.position.set(
      (Math.random() - 0.5) * 0.6,
      0.5 + Math.random() * 1.5,
      (Math.random() - 0.5) * 0.6
    );
    sprite.userData = {
      speedY: 0.006 + Math.random() * 0.008,
      expandSpeed: 0.003 + Math.random() * 0.003,
      baseScale: 0.5 + Math.random() * 0.3
    };
    scene.add(sprite);
    steamPuffs.push(sprite);
  }

  // Build the 3D Scenes
  createHandi();
  createSkewers();
  createSpiceGalaxy();

  // ==========================================
  // INTERACTION: MOUSE ROTATION & PARALLAX
  // ==========================================
  let isDragging = false;
  let prevMouseX = 0;
  let prevMouseY = 0;
  let targetRotY = 0;
  let targetRotX = 0;
  let currentRotY = 0;
  let currentRotX = 0;

  let parallaxX = 0;
  let parallaxY = 0;

  // Drag interaction
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      targetRotY += deltaX * 0.008;
      targetRotX += deltaY * 0.008;
      targetRotX = Math.max(-0.6, Math.min(0.6, targetRotX));
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    }

    // Parallax
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    parallaxX = nx * 0.35;
    parallaxY = ny * 0.2;
  });

  // Touch controls for mobile
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  canvas.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      const deltaX = e.touches[0].clientX - prevMouseX;
      const deltaY = e.touches[0].clientY - prevMouseY;
      targetRotY += deltaX * 0.01;
      targetRotX += deltaY * 0.01;
      targetRotX = Math.max(-0.6, Math.min(0.6, targetRotX));
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  // Reset Camera View
  const resetBtn = document.getElementById('reset-cam-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      targetRotY = 0;
      targetRotX = 0;
      camera.position.set(0, 1.8, 5.2);
    });
  }

  // Scene Switching Buttons
  const btnHandi = document.getElementById('scene-btn-handi');
  const btnSkewer = document.getElementById('scene-btn-skewer');
  const btnSpices = document.getElementById('scene-btn-spices');

  function updateSceneButtons(activeBtn) {
    [btnHandi, btnSkewer, btnSpices].forEach(b => {
      if (!b) return;
      b.classList.remove('bg-amber-500', 'text-black', 'font-bold');
      b.classList.add('text-stone-300');
    });
    if (activeBtn) {
      activeBtn.classList.remove('text-stone-300');
      activeBtn.classList.add('bg-amber-500', 'text-black', 'font-bold');
    }
  }

  if (btnHandi) {
    btnHandi.addEventListener('click', () => {
      currentSceneMode = 'handi';
      handiGroup.visible = true;
      skewerGroup.visible = false;
      spiceGalaxyGroup.visible = false;
      targetRotY += 0.85;
      updateSceneButtons(btnHandi);
    });
  }

  if (btnSkewer) {
    btnSkewer.addEventListener('click', () => {
      currentSceneMode = 'skewer';
      handiGroup.visible = false;
      skewerGroup.visible = true;
      spiceGalaxyGroup.visible = false;
      targetRotY += 0.85;
      updateSceneButtons(btnSkewer);
    });
  }

  if (btnSpices) {
    btnSpices.addEventListener('click', () => {
      currentSceneMode = 'spices';
      handiGroup.visible = false;
      skewerGroup.visible = false;
      spiceGalaxyGroup.visible = true;
      targetRotY += 0.85;
      updateSceneButtons(btnSpices);
    });
  }

  // Lighting Mode Preset Switcher
  const lightToggleBtn = document.getElementById('light-mode-toggle');
  let lightModeIndex = 0;
  const lightModes = [
    { name: 'Royal Amber', key: 0xffb84d, rim: 0xff4422, amb: 0xffeedd },
    { name: 'Midnight Dhaba', key: 0x4466ff, rim: 0xff2200, amb: 0x111c33 },
    { name: 'Tandoor Sunset', key: 0xff7722, rim: 0xffd700, amb: 0x441100 }
  ];

  if (lightToggleBtn) {
    lightToggleBtn.addEventListener('click', () => {
      lightModeIndex = (lightModeIndex + 1) % lightModes.length;
      const mode = lightModes[lightModeIndex];
      keyLight.color.setHex(mode.key);
      rimLight.color.setHex(mode.rim);
      ambientLight.color.setHex(mode.amb);
      lightToggleBtn.title = `Lighting Mode: ${mode.name}`;
    });
  }

  // Resize handler
  function onResize() {
    width = container.clientWidth || 480;
    height = container.clientHeight || width || 480;
    if (width > 0 && height > 0) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
  }
  window.addEventListener('resize', onResize);
  setTimeout(onResize, 200);
  window.addEventListener('load', onResize);

  // ==========================================
  // MAIN ANIMATION LOOP
  // ==========================================
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    // Smooth inertia rotation
    currentRotY += (targetRotY - currentRotY) * 0.08;
    currentRotX += (targetRotX - currentRotX) * 0.08;

    // Subtle automatic constant turntable rotation
    if (!isDragging) {
      targetRotY += 0.0035;
    }

    mainStage.rotation.y = currentRotY;
    mainStage.rotation.x = currentRotX;

    // Camera cinematic opening glide & parallax follow
    camera.position.z += (5.2 - camera.position.z) * 0.035;
    camera.position.x += (parallaxX - camera.position.x) * 0.05;
    camera.position.y += (1.8 + parallaxY - camera.position.y) * 0.05;
    camera.lookAt(0, 0.3, 0);

    // Glowing charcoal light pulsation
    emberLight.intensity = 3.0 + Math.sin(elapsed * 7) * 0.8 + Math.cos(elapsed * 13) * 0.4;
    soupGlow.intensity = 1.8 + Math.sin(elapsed * 4) * 0.3;

    // Animate rising ember sparks
    const positions = emberParticles.geometry.attributes.position.array;
    for (let i = 0; i < emberCount; i++) {
      const v = emberVel[i];
      positions[i * 3 + 1] += v.vy; // move up
      positions[i * 3] += Math.sin(elapsed * 3 + i) * 0.004;
      positions[i * 3 + 2] += Math.cos(elapsed * 3 + i) * 0.004;

      // Reset when floating too high
      if (positions[i * 3 + 1] > 3.2) {
        positions[i * 3 + 1] = -0.6;
        positions[i * 3] = v.baseX + (Math.random() - 0.5) * 0.4;
        positions[i * 3 + 2] = v.baseZ + (Math.random() - 0.5) * 0.4;
      }
    }
    emberParticles.geometry.attributes.position.needsUpdate = true;

    // Animate steam puffs
    steamPuffs.forEach((puff, idx) => {
      puff.position.y += puff.userData.speedY;
      const curScale = puff.scale.x + puff.userData.expandSpeed * 0.5;
      puff.scale.set(curScale, curScale, curScale);

      // Dissipate
      if (puff.position.y > 2.6) {
        puff.position.y = 0.5 + Math.random() * 0.3;
        puff.position.x = (Math.random() - 0.5) * 0.5;
        puff.position.z = (Math.random() - 0.5) * 0.5;
        const b = puff.userData.baseScale;
        puff.scale.set(b, b, b);
      }
    });

    // Animate 3D Spice Galaxy if visible
    if (currentSceneMode === 'spices') {
      spiceMeshes.forEach((mesh) => {
        mesh.userData.angle += mesh.userData.speed * delta;
        const r = mesh.userData.orbitRadius;
        mesh.position.x = Math.cos(mesh.userData.angle) * r;
        mesh.position.z = Math.sin(mesh.userData.angle) * r;
        mesh.position.y += Math.sin(elapsed * 2 + mesh.userData.angle) * 0.004;

        mesh.rotation.x += mesh.userData.rotSpeed.x;
        mesh.rotation.y += mesh.userData.rotSpeed.y;
        mesh.rotation.z += mesh.userData.rotSpeed.z;
      });

      if (spiceGalaxyGroup.userData.dustPoints) {
        spiceGalaxyGroup.userData.dustPoints.rotation.y = elapsed * 0.08;
      }
    }

    renderer.render(scene, camera);
  }

  animate();
})();
