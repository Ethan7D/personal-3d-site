/* ========================================
   Three.js Shared Background - Particle Field
   Loaded on every page. Creates a fixed
   WebGL canvas with a starfield + mouse parallax.
   Configurable via window.THREE_BG_CONFIG.
   ======================================== */

(function () {
  if (typeof THREE === 'undefined') {
    console.warn('[three-bg] THREE not loaded, skipping 3D background');
    return;
  }

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Detect low-perf devices
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 600 : 1800;
  const lineDistance = isMobile ? 80 : 120;

  // ---------- Setup ----------
  const canvas = document.createElement('canvas');
  canvas.id = 'bg-canvas';
  document.body.insertBefore(canvas, document.body.firstChild);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030308, 0.0008);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.z = 400;

  // ---------- Particles ----------
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  const sizes = [];

  const palette = [
    new THREE.Color(0x00f0ff), // cyan
    new THREE.Color(0xff2d95), // magenta
    new THREE.Color(0x8b5cf6), // purple
    new THREE.Color(0x00ff9d), // green
    new THREE.Color(0xffffff)  // white
  ];

  for (let i = 0; i < particleCount; i++) {
    // Distribute in a sphere
    const radius = 200 + Math.random() * 600;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions.push(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors.push(color.r, color.g, color.b);
    sizes.push(Math.random() * 2 + 0.5);
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  // Custom shader for glow
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      pixelRatio: { value: renderer.getPixelRatio() }
    },
    vertexShader: `
      attribute vec3 color;
      varying vec3 vColor;
      uniform float time;
      uniform float pixelRatio;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (8.0 / -mvPosition.z) * 100.0 * pixelRatio;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vColor, alpha * 0.8);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(geometry, particleMaterial);
  scene.add(particles);

  // ---------- Connection Lines (constellation) ----------
  let lineMesh = null;
  if (!isMobile) {
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        if (linePositions.length > 60000) break; // cap for perf
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < lineDistance) {
          linePositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
          linePositions.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        }
      }
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending
    });
    lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineMesh);
  }

  // ---------- Mouse Parallax ----------
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // ---------- Scroll Effect ----------
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  // ---------- Animation Loop ----------
  const clock = new THREE.Clock();
  let isVisible = true;

  // Pause when tab hidden
  document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
  });

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const elapsed = clock.getElapsedTime();

    // Smooth mouse follow
    targetX += (mouseX - targetX) * 0.03;
    targetY += (mouseY - targetY) * 0.03;

    // Camera parallax
    camera.position.x = targetX * 50;
    camera.position.y = targetY * 50;
    camera.position.z = 400 - scrollY * 0.08;
    camera.lookAt(scene.position);

    // Rotate particles
    particles.rotation.y = elapsed * 0.03;
    particles.rotation.x = elapsed * 0.01;
    if (lineMesh) {
      lineMesh.rotation.y = elapsed * 0.03;
      lineMesh.rotation.x = elapsed * 0.01;
    }

    // Shader time
    particleMaterial.uniforms.time.value = elapsed;

    renderer.render(scene, camera);
  }
  animate();

  // ---------- Resize ----------
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Expose for page-specific scenes
  window.THREE_BG = { renderer, scene, camera, THREE };
})();
