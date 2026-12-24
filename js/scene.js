/* ==========================================================================
   Hero 3D scene — a slowly rotating "data sphere" framed around the portrait.
   Three.js is vendored locally (js/vendor) so there is no external CDN
   dependency on GitHub Pages. The scene degrades silently if WebGL is absent.
   ========================================================================== */

(async () => {
    'use strict';

    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 900px)').matches;

    const fail = () => {
        document.body.classList.add('no-webgl');
        canvas.hidden = true;
    };

    let ready = false;
    const markReady = () => {
        if (ready) return;
        ready = true;
        canvas.classList.add('is-ready');
    };

    let THREE;
    try {
        THREE = await import('./vendor/three.module.min.js');
    } catch (error) {
        fail();
        return;
    }

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
    } catch (error) {
        fail();
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.6));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 120);
    camera.position.set(0, 0, 7.5);

    const group = new THREE.Group();
    group.rotation.set(-0.04, 0.38, 0);
    scene.add(group);

    /* ---------- Soft round particle sprite ---------- */
    function createDotTexture() {
        const size = 64;
        const surface = document.createElement('canvas');
        surface.width = size;
        surface.height = size;
        const context = surface.getContext('2d');
        if (!context) return null;

        const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.32, 'rgba(255, 255, 255, 0.72)');
        gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.16)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        context.fillStyle = gradient;
        context.fillRect(0, 0, size, size);

        const texture = new THREE.CanvasTexture(surface);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }

    const dotTexture = createDotTexture();

    /* ---------- Particles arranged on a sphere ---------- */
    const particleCount = isMobile ? 850 : 1700;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorA = new THREE.Color('#93c5fd');
    const colorB = new THREE.Color('#22d3ee');
    const colorC = new THREE.Color('#a5b4fc');
    const radius = 2.45;

    for (let i = 0; i < particleCount; i += 1) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = radius * (0.84 + Math.random() * 0.2);

        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

        const tint = Math.random();
        const color = tint < 0.55
            ? colorA.clone().lerp(colorB, Math.random())
            : colorB.clone().lerp(colorC, Math.random());

        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.05,
        map: dotTexture,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    /* ---------- Bright "data nodes" ---------- */
    const nodeCount = isMobile ? 18 : 34;
    const nodePositions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i += 1) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = radius * 1.02;

        nodePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        nodePositions[i * 3 + 1] = r * Math.cos(phi);
        nodePositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));

    const nodeMaterial = new THREE.PointsMaterial({
        size: 0.14,
        map: dotTexture,
        sizeAttenuation: true,
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const nodes = new THREE.Points(nodeGeometry, nodeMaterial);
    group.add(nodes);

    /* ---------- Wireframe shells ---------- */
    const shellOne = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.62, 1),
        new THREE.MeshBasicMaterial({
            color: 0x3b82f6,
            wireframe: true,
            transparent: true,
            opacity: 0.12
        })
    );
    group.add(shellOne);

    const shellTwo = new THREE.Mesh(
        new THREE.IcosahedronGeometry(3.02, 0),
        new THREE.MeshBasicMaterial({
            color: 0x22d3ee,
            wireframe: true,
            transparent: true,
            opacity: 0.07
        })
    );
    group.add(shellTwo);

    /* ---------- Orbital rings ---------- */
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22
    });

    const ringOne = new THREE.Mesh(new THREE.TorusGeometry(3.18, 0.005, 3, 180), ringMaterial);
    ringOne.rotation.x = Math.PI / 2.55;
    group.add(ringOne);

    const ringTwo = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.004, 3, 180), ringMaterial.clone());
    ringTwo.material.opacity = 0.12;
    ringTwo.rotation.x = Math.PI / 1.85;
    ringTwo.rotation.y = 0.65;
    group.add(ringTwo);

    /* ---------- Soft core glow ---------- */
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const glowContext = glowCanvas.getContext('2d');
    if (glowContext) {
        const gradient = glowContext.createRadialGradient(128, 128, 0, 128, 128, 128);
        gradient.addColorStop(0, 'rgba(125, 211, 252, 0.4)');
        gradient.addColorStop(0.42, 'rgba(59, 130, 246, 0.14)');
        gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
        glowContext.fillStyle = gradient;
        glowContext.fillRect(0, 0, 256, 256);
    }

    const glowTexture = new THREE.CanvasTexture(glowCanvas);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTexture,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.75
    }));
    glow.scale.set(7.5, 7.5, 1);
    group.add(glow);

    /* ---------- Distant starfield ---------- */
    const starCount = isMobile ? 220 : 460;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 9 + Math.random() * 16;

        starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = r * Math.cos(phi);
        starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({
        size: 0.09,
        map: dotTexture,
        sizeAttenuation: true,
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    }));

    scene.add(stars);

    /* ---------- Layout: frame the sphere around the portrait ---------- */
    function layout() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width || !height) return;

        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        const visibleWidth = visibleHeight * camera.aspect;

        const portrait = document.querySelector('.portrait');
        if (portrait) {
            const canvasRect = canvas.getBoundingClientRect();
            const portraitRect = portrait.getBoundingClientRect();

            if (canvasRect.width > 0 && portraitRect.width > 0) {
                const centerX = (portraitRect.left + portraitRect.width / 2 - canvasRect.left) / canvasRect.width;
                const centerY = (portraitRect.top + portraitRect.height / 2 - canvasRect.top) / canvasRect.height;

                group.position.x = (centerX - 0.5) * visibleWidth;
                group.position.y = (0.5 - centerY) * visibleHeight;

                const portraitWorld = (portraitRect.width / canvasRect.width) * visibleWidth;
                const scale = Math.max(0.52, Math.min(1.02, (portraitWorld * 1.85) / 5.24));
                group.scale.setScalar(scale);
            }
        }

        if (reduceMotion) renderer.render(scene, camera);
    }

    layout();

    if ('ResizeObserver' in window) {
        const resizeObserver = new ResizeObserver(() => layout());
        resizeObserver.observe(canvas.parentElement || canvas);
    } else {
        window.addEventListener('resize', layout);
    }

    let visible = true;
    let running = true;

    canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault();
        running = false;
        fail();
    });

    /* ---------- Reduced motion: a single, still frame ---------- */
    if (reduceMotion) {
        running = false;
        layout();
        markReady();
        return;
    }

    /* ---------- Pointer parallax ---------- */
    const pointer = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };

    window.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        pointerTarget.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointerTarget.y = (event.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    /* ---------- Visibility control ---------- */
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                visible = entry.isIntersecting;
            });
        }, { threshold: 0 });

        observer.observe(canvas.parentElement || canvas);
    }

    document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
    });

    /* ---------- Animation ---------- */
    const clock = new THREE.Clock();

    function render() {
        if (!running || !visible) return;

        const time = clock.getElapsedTime();

        pointer.x += (pointerTarget.x - pointer.x) * 0.045;
        pointer.y += (pointerTarget.y - pointer.y) * 0.045;

        group.rotation.y = time * 0.11 + pointer.x * 0.28;
        group.rotation.x = Math.sin(time * 0.22) * 0.075 + pointer.y * 0.16;

        shellTwo.rotation.y = -time * 0.07;
        shellTwo.rotation.z = Math.sin(time * 0.15) * 0.1;

        ringOne.rotation.z = time * 0.16;
        ringTwo.rotation.z = -time * 0.11;

        nodes.rotation.y = time * 0.05;

        particleMaterial.opacity = 0.82 + Math.sin(time * 1.1) * 0.1;
        glow.material.opacity = 0.7 + Math.sin(time * 0.8) * 0.08;

        camera.position.x = pointer.x * 0.55;
        camera.position.y = -pointer.y * 0.38;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        markReady();
    }

    function loop() {
        render();
        window.requestAnimationFrame(loop);
    }

    window.requestAnimationFrame(loop);
})();
