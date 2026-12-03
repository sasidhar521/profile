/**
 * ============================================================
 * NELLURU SASIDHAR — DEVFOLIO 3D SCRIPT (ENGINEERING MATRIX SUITE)
 *
 * 1. 3D Engineering Geodesic Quantum Core (CAD wireframe lattice)
 * 2. Dual Concentric Engineering Caliper / Gimbal Rings
 * 3. 3D Neural Network / Circuit Lattice with dynamic node drift
 * 4. 3D Engineering Waveform Oscilloscope Ground Grid
 * 5. Magnetic Trailing Cursor & Physics 3D Tilt
 * 6. GSAP ScrollTrigger section timeline
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       📌 CHANGE 1: RESUME & CONTACT HANDLERS
       ========================================================================== */
    window.downloadResume = function() {
        alert('Resume download triggered! Place your PDF in assets/ folder and link it here.');
    };

    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your message has been sent to Sasidhar.');
            contactForm.reset();
        });
    }

    // Mobile Navigation Drawer Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    /* ==========================================================================
       📌 CHANGE 2: 3D CARD TILT EFFECT (Physics-based hover depth)
       ========================================================================== */
    const tiltCards = document.querySelectorAll('.tilt-card, .interactive-card');
    tiltCards.forEach((card) => {
        card.addEventListener('pointermove', (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            const rotateY = (x - 0.5) * 14;
            const rotateX = (0.5 - y) * 14;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
            card.style.boxShadow = `0 18px 30px -12px rgba(229, 169, 60, 0.22), ${rotateY * -1.5}px ${rotateX * 1.5}px 25px rgba(0,0,0,0.35)`;
        });

        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
            card.style.boxShadow = '';
        });
    });

    /* ==========================================================================
       📌 CHANGE 3: MAGNETIC TRAILING CURSOR
       ========================================================================== */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (cursorDot) {
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        }
    });

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;

        if (cursorRing) {
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverables = document.querySelectorAll('a, button, input, textarea, .interactive-card');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorRing) {
                cursorRing.style.width = '52px';
                cursorRing.style.height = '52px';
                cursorRing.style.borderColor = '#E5A93C';
                cursorRing.style.backgroundColor = 'rgba(229, 169, 60, 0.15)';
            }
        });
        el.addEventListener('mouseleave', () => {
            if (cursorRing) {
                cursorRing.style.width = '36px';
                cursorRing.style.height = '36px';
                cursorRing.style.borderColor = 'rgba(225, 225, 225, 0.4)';
                cursorRing.style.backgroundColor = 'transparent';
            }
        });
    });

    /* ==========================================================================
       📌 CHANGE 4: THREE.JS 3D ENGINEERING & COMPUTING MATRIX
       ========================================================================== */
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0d0e, 0.012);

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 1, 18);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Master 3D Group for Engineering Core Assemblage
    const engineeringCore = new THREE.Group();
    scene.add(engineeringCore);

    // ==========================================================================
    // A. CENTRAL 3D ENGINEERING GEODESIC ICOSAHEDRON (CAD Wireframe Lattice)
    // ==========================================================================
    const icoGeo = new THREE.IcosahedronGeometry(3.6, 2);

    // Wireframe structure
    const icoWireMat = new THREE.MeshBasicMaterial({
        color: 0xE5A93C,
        wireframe: true,
        transparent: true,
        opacity: 0.45
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoWireMat);
    engineeringCore.add(icoMesh);

    // Inner Solid Dark Quantum Core with Gold Specular
    const innerCoreGeo = new THREE.IcosahedronGeometry(2.4, 1);
    const innerCoreMat = new THREE.MeshStandardMaterial({
        color: 0x121518,
        emissive: 0x3d2707,
        metalness: 0.9,
        roughness: 0.2,
        wireframe: false
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    engineeringCore.add(innerCoreMesh);

    // Glowing Geometric Vertices
    const vertexPointsGeo = new THREE.IcosahedronGeometry(3.6, 2);
    const vertexPointsMat = new THREE.PointsMaterial({
        color: 0xFFF0D4,
        size: 0.22,
        transparent: true,
        opacity: 0.9
    });
    const vertexPoints = new THREE.Points(vertexPointsGeo, vertexPointsMat);
    engineeringCore.add(vertexPoints);

    // ==========================================================================
    // B. DUAL CONCENTRIC ENGINEERING CALIPER / GIMBAL RINGS
    // ==========================================================================
    const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x38BDF8, // Cyan engineering caliper
        wireframe: true,
        transparent: true,
        opacity: 0.35
    });
    const ringGeo1 = new THREE.TorusGeometry(5.2, 0.04, 8, 80);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    engineeringCore.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xE5A93C, // Gold coordinate axis
        wireframe: true,
        transparent: true,
        opacity: 0.35
    });
    const ringGeo2 = new THREE.TorusGeometry(6.4, 0.04, 8, 90);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    engineeringCore.add(ring2);

    // ==========================================================================
    // C. 3D ENGINEERING GROUND WAVEFORM / CIRCUIT GRID
    // ==========================================================================
    const gridRows = 35;
    const gridCols = 35;
    const gridGeometry = new THREE.PlaneGeometry(60, 60, gridRows - 1, gridCols - 1);
    gridGeometry.rotateX(-Math.PI / 2.2);

    const gridMaterial = new THREE.MeshBasicMaterial({
        color: 0x1E2328,
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const terrainGrid = new THREE.Mesh(gridGeometry, gridMaterial);
    terrainGrid.position.y = -6.5;
    scene.add(terrainGrid);

    // Store original Z positions for wave physics
    const originalPositions = gridGeometry.attributes.position.array.slice();

    // ==========================================================================
    // D. 3D NEURAL DATA NODES (AI, Machine Learning & Computing)
    // ==========================================================================
    const nodeCount = 120;
    const nodeGeo = new THREE.BufferGeometry();
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities = [];

    for (let i = 0; i < nodeCount; i++) {
        nodePositions[i * 3] = (Math.random() - 0.5) * 50;
        nodePositions[i * 3 + 1] = (Math.random() - 0.5) * 35;
        nodePositions[i * 3 + 2] = (Math.random() - 0.5) * 30;

        nodeVelocities.push({
            x: (Math.random() - 0.5) * 0.04,
            y: (Math.random() - 0.5) * 0.04,
            z: (Math.random() - 0.5) * 0.03
        });
    }

    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodeMat = new THREE.PointsMaterial({
        color: 0xE5A93C,
        size: 0.28,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
    });
    const neuralNodes = new THREE.Points(nodeGeo, nodeMat);
    scene.add(neuralNodes);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.8);
    scene.add(ambientLight);

    const goldPoint = new THREE.PointLight(0xE5A93C, 3.5, 30);
    goldPoint.position.set(5, 5, 8);
    scene.add(goldPoint);

    const cyanPoint = new THREE.PointLight(0x38BDF8, 2.5, 25);
    cyanPoint.position.set(-6, -4, 6);
    scene.add(cyanPoint);

    // ==========================================================================
    // 5. GSAP SCROLLTRIGGER ENGINE POSITIONING
    // Translates & rotates the engineering core as you scroll sections
    // ==========================================================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Projects section: Shift core right
        gsap.timeline({
            scrollTrigger: {
                trigger: '#projects',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2
            }
        })
        .to(engineeringCore.position, { x: 4.2, y: -0.5, z: -2.5 }, 0)
        .to(engineeringCore.rotation, { y: Math.PI * 0.9, x: 0.4 }, 0);

        // Hackathons section: Shift core left
        gsap.timeline({
            scrollTrigger: {
                trigger: '#hackathons',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2
            }
        })
        .to(engineeringCore.position, { x: -4.5, y: -0.8, z: -1.5 }, 0)
        .to(engineeringCore.rotation, { y: Math.PI * 1.8, z: 0.6 }, 0);

        // About section: Center and zoom for inspection
        gsap.timeline({
            scrollTrigger: {
                trigger: '#about',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2
            }
        })
        .to(engineeringCore.position, { x: 0, y: 1.0, z: -4 }, 0)
        .to(engineeringCore.rotation, { x: Math.PI * 0.5, y: Math.PI * 2.2 }, 0);
    }

    // ==========================================================================
    // 6. ANIMATION LOOP WITH OSCILLOSCOPE WAVE & PARALLAX
    // ==========================================================================
    let mouseXParallax = 0;
    let mouseYParallax = 0;

    window.addEventListener('mousemove', (e) => {
        mouseXParallax = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseYParallax = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    const clock = new THREE.Clock();

    function renderLoop() {
        requestAnimationFrame(renderLoop);
        const elapsed = clock.getElapsedTime();

        // 1. Engineering Core Multi-Axis Rotation
        icoMesh.rotation.y = elapsed * 0.25;
        icoMesh.rotation.x = elapsed * 0.15;
        vertexPoints.rotation.y = elapsed * 0.25;
        vertexPoints.rotation.x = elapsed * 0.15;
        innerCoreMesh.rotation.y = -elapsed * 0.35;

        ring1.rotation.z = elapsed * 0.3;
        ring1.rotation.x = elapsed * 0.15;
        ring2.rotation.y = -elapsed * 0.25;
        ring2.rotation.z = -elapsed * 0.2;

        // 2. Oscilloscope Grid Waves
        const posArray = terrainGrid.geometry.attributes.position.array;
        for (let i = 0; i < posArray.length; i += 3) {
            const u = posArray[i];
            const v = posArray[i + 1];
            posArray[i + 2] = originalPositions[i + 2] + Math.sin(u * 0.2 + elapsed * 1.5) * 0.6 + Math.cos(v * 0.2 + elapsed * 1.2) * 0.6;
        }
        terrainGrid.geometry.attributes.position.needsUpdate = true;

        // 3. Neural Data Node Drift
        const nodeArr = neuralNodes.geometry.attributes.position.array;
        for (let i = 0; i < nodeCount; i++) {
            nodeArr[i * 3] += nodeVelocities[i].x;
            nodeArr[i * 3 + 1] += nodeVelocities[i].y;
            nodeArr[i * 3 + 2] += nodeVelocities[i].z;

            // Bounce within bounding area
            if (Math.abs(nodeArr[i * 3]) > 25) nodeVelocities[i].x *= -1;
            if (Math.abs(nodeArr[i * 3 + 1]) > 18) nodeVelocities[i].y *= -1;
            if (Math.abs(nodeArr[i * 3 + 2]) > 15) nodeVelocities[i].z *= -1;
        }
        neuralNodes.geometry.attributes.position.needsUpdate = true;

        // 4. Smooth Mouse Parallax
        scene.rotation.y += (mouseXParallax * 0.08 - scene.rotation.y) * 0.05;
        scene.rotation.x += (-mouseYParallax * 0.08 - scene.rotation.x) * 0.05;

        renderer.render(scene, camera);
    }
    renderLoop();

    // Window Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    /* ==========================================================================
       7. FLOATING LIVE BADGE DISMISS
       ========================================================================== */
    window.dismissBadge = function(button) {
        const badge = button.closest('.floating-badge');
        if (badge) {
            badge.style.opacity = '0';
            badge.style.transform = 'translateY(15px) scale(0.95)';
            setTimeout(() => badge.remove(), 300);
        }
    };

    /* ==========================================================================
       8. COMPACT DIRECTORY FILTERING (Projects vs Hackathons)
       ========================================================================== */
    window.filterDirectory = function(category) {
        const items = document.querySelectorAll('.directory-item');
        const btnAll = document.getElementById('filter-all');
        const btnProject = document.getElementById('filter-project');
        const btnHackathon = document.getElementById('filter-hackathon');

        [btnAll, btnProject, btnHackathon].forEach(btn => {
            if (btn) {
                btn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-400 hover:text-white transition-all';
            }
        });

        const activeBtn = document.getElementById('filter-' + category);
        if (activeBtn) {
            activeBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all bg-[#E5A93C] text-black shadow-md';
        }

        items.forEach(item => {
            if (category === 'all' || item.classList.contains(category)) {
                item.style.display = 'flex';
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            } else {
                item.style.display = 'none';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.96)';
            }
        });
    };

    // Auto-filter if URL hash is #hackathons
    if (window.location.hash === '#hackathons') {
        window.filterDirectory('hackathon');
    }

    /* ==========================================================================
       9. DEEP DIVE DETAIL MODAL ENGINE & INTERACTIVE PHOTO GALLERY
       ========================================================================== */
    const itemDetailsDatabase = {
        'sensors': {
            badge: 'PROJECT 01 · EMBEDDED SYSTEMS & HARDWARE',
            institution: 'Alliance University · Batch 2030',
            title: 'Sensors: Ultrasonic, Infrared, Touch Sensor',
            tagline: 'Hands-on hardware study: understanding physical transducer working procedures, pinouts, and signal response.',
            status: 'Calibrated & Benchmarked',
            images: [
                {
                    url: 'images/project1/UTIA_1.jpeg',
                    fallback: 'images/project1/UTIA_1.jpeg',
                    title: 'Multi-Sensor Testbed & Breadboard Wiring Rig'
                },
                {
                    url: 'images/project1/UTIA_2.jpeg',
                    fallback: 'images/project1/UTIA_2.jpeg',
                    title: 'Pinout Interfacing, Power Distribution & Pull-Up Configuration',
                    caption: 'Detailed jumper routing connecting VCC, GND, Echo/Trig, and output state pins to microcontroller signal buses.'
                },
                {
                    url: 'images/project1/UTIA_3.jpeg',
                    fallback: 'images/project1/UTIA_3.jpeg',
                    title: 'Live Signal Verification & Active Proximity Testing',
                    caption: 'Benchmarking acoustic pulse delays and digital switching thresholds in real-time under laboratory conditions.'
                },
                {
                    url: 'images/project1/infrared_1.jpeg',
                    fallback: 'images/project1/infrared_1.jpeg',
                    title: 'Infrared Sensor Setup'
                },
                {
                    url: 'images/project1/angletilt_1.jpeg',
                    fallback: 'images/project1/angletilt_1.jpeg',
                    title: 'Angle Tilt Sensor'
                },
                {
                    url: 'images/project1/angle tilt_2.jpeg',
                    fallback: 'images/project1/angletilt_2.jpeg',
                    title: 'Angle Tilt Sensor Testing'
                },
                {
                    url: 'images/project1/LRSA_1.jpeg',
                    fallback: 'images/project1/LRSA_1.jpeg',
                    title: 'LRSA Circuit on Breadboard'
                },
                {
                    url: 'images/project1/LSRA_2.jpeg',
                    fallback: 'images/project1/LRSA_2.jpeg',
                    title: 'LRSA Circuit Testing'
                },
                {
                    url: 'images/project1/magnetuc hallineear_1.jpeg',
                    fallback: 'images/project1/magnetic_hall_linear_1.jpeg',
                    title: 'Linear Magnetic Hall Sensor'
                },
                {
                    url: 'images/project1/soil moisture.jpeg',
                    fallback: 'images/project1/soil_moisture.jpeg',
                    title: 'Soil Moisture Sensor'
                },
                {
                    url: 'images/project1/temp_1.jpeg',
                    fallback: 'images/project1/temp_1.jpeg',
                    title: 'Temperature Sensor'
                }
                // Your last image goes here: add a comma after the entry above, then copy a block
            ],
            objective: 'There was no pre-existing problem statement or artificial challenge for this project. Our primary objective was hands-on discovery: we wanted to know exactly how real sensors work, observe physical phenomena conversion into electrical signals, and master the complete operating procedure through direct breadboard prototyping.',
            sensorsExplained: [
                {
                    name: 'Ultrasonic Sensor (HC-SR04)',
                    badge: 'Acoustic Time-of-Flight',
                    color: '#E5A93C',
                    explanation: 'Emits a 40 kHz high-frequency ultrasonic sound burst via a piezoelectric transmitter transducer and clocks the exact round-trip duration until the echo bounces off an obstacle and hits the receiver. The microcontroller computes distance using the formula: Distance = (Time × Speed of Sound in Air) / 2.'
                },
                {
                    name: 'Infrared (IR) Sensor',
                    badge: 'Optical Reflection & Photodetection',
                    color: '#38BDF8',
                    explanation: 'Constantly beams focused infrared light from an IR emitter LED. When an obstacle reflects this invisible light back into the onboard photodiode detector, the voltage drop across the comparator triggers an instantaneous digital logic shift (HIGH to LOW) to indicate proximity.'
                },
                {
                    name: 'Touch Sensor (Capacitive TTP223)',
                    badge: 'Electrostatic Capacitance Coupling',
                    color: '#34D399',
                    explanation: 'Continuously monitors dielectric capacitance on a conductive copper electrode pad. When a human finger touches or enters the near field, the body natural capacitance alters the charge level, triggering an onboard IC to output a stable, clean, debounced digital pulse.'
                }
            ],
            outcomes: [
                'Attained comprehensive mastery over the operating procedures, trigger signals, and return pulses of ultrasonic, optical, and capacitive transducers.',
                'Learned how to solve real hardware edge cases: false reflections, acoustic dead zones (<2cm), ambient IR interference, and mechanical switch bounce.',
                'Gained practical breadboard wiring, multimeter probing, and oscilloscope/logic analyzer signal verification skills.',
                'Established the critical hardware foundation needed for autonomous mobile robots, obstacle avoidance algorithms, and embedded AI telemetry.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V – 5.0V DC (Breadboard Bus)' },
                { label: 'Ultrasonic Range', value: '2 cm to 400 cm (±3mm precision)' },
                { label: 'IR Proximity Range', value: '2 cm to 30 cm (potentiometer adjustable)' },
                { label: 'Touch Response Time', value: '< 60ms fast mode, low-power standby' },
                { label: 'MCU Compatibility', value: 'Arduino Uno / ESP32 / Raspberry Pi Pico' }
            ]
        },

        /* ==================================================================
           PROJECT 2 HUB: opens a page with 5 items.
           To finish item 3, 4 or 5: change `ready: false` to `ready: true`,
           fill in title / desc / image, and add a matching entry (like
           'laptop' or 'controller' below) using the same id.
           ================================================================== */
        'project2': {
            badge: 'PROJECT 02 · OPENED ELECTRICAL ITEMS',
            institution: 'Alliance University · Batch 2030',
            title: 'Teardown Lab: 5 Opened Electrical Items',
            tagline: 'Five electrical items opened up, photographed, labelled and explained. Pick an item below to see its photos, parts and how it works.',
            subItems: [
                {
                    id: 'laptop',
                    number: 1,
                    ready: true,
                    title: 'Laptop Motherboard',
                    desc: 'Processor, socket, cooling system, memory slots and ports.',
                    image: 'images/project2/laptop_motherboard_labelled_v2.jpg',
                    tag: '8 Photos'
                },
                {
                    id: 'controller',
                    number: 2,
                    ready: true,
                    title: 'Xbox Wireless Controller',
                    desc: 'Main circuit board, thumbsticks, rumble motors and connectors.',
                    image: 'images/project2/controller_labelled.png',
                    tag: '3 Photos'
                },
                {
                    id: 'speaker',
                    number: 3,
                    ready: true,
                    title: 'Desktop Speaker',
                    desc: 'Cone, voice coil, magnet and amplifier board.',
                    image: 'images/project2/speaker_labelled.png',
                    tag: '3 Photos'
                },
                {
                    id: 'keyboard',
                    number: 4,
                    ready: true,
                    title: 'Computer Keyboard',
                    desc: 'Keycaps, rubber domes, membrane layers and controller board.',
                    image: 'images/project2/keyboard_5.jpeg',
                    tag: '5 Photos'
                },
                {
                    id: 'mouse',
                    number: 5,
                    ready: true,
                    title: 'Computer Mouse',
                    desc: 'Optical sensor, scroll wheel, click switches and circuit board.',
                    image: 'images/project2/mouse_labelled.png',
                    tag: '3 Photos'
                }
            ]
        },

        'laptop': {
            badge: 'PROJECT 02 · ITEM 1 · LAPTOP HARDWARE & DISASSEMBLY',
            institution: 'Alliance University · Batch 2030',
            title: 'Laptop Anatomy: Motherboard, Processor & Cooling System',
            tagline: 'Hands-on teardown of a laptop: identifying, labelling and understanding the function of each major internal component.',
            status: 'Disassembled & Labelled',
            images: [
                {
                    url: 'images/project2/laptop_motherboard_labelled_v2.jpg',
                    fallback: 'images/project2/laptop_motherboard_labelled_v2.jpg',
                    title: 'Labelled Motherboard Overview',
                    caption: 'Top view of the opened laptop motherboard with 17 key parts numbered and colour-coded by function.'
                },
                {
                    url: 'images/project2/laptop_1.jpeg',
                    fallback: 'images/project2/laptop_1.jpeg',
                    title: 'Intel Core i5-520M Processor (Top View)',
                    caption: 'The top of the processor package, showing its two silicon dies and the markings that identify the model.'
                },
                {
                    url: 'images/project2/laptop_2.jpeg',
                    fallback: 'images/project2/laptop_2.jpeg',
                    title: 'Processor Pin Grid (Underside)',
                    caption: 'The underside is covered in hundreds of gold-plated pins that make electrical contact with the motherboard socket.'
                },
                {
                    url: 'images/project2/laptop_3.jpeg',
                    fallback: 'images/project2/laptop_3.jpeg',
                    title: 'Empty CPU Socket',
                    caption: 'The socket with the processor removed, showing the grid of contact holes and the cam screw that locks the chip in place.'
                },
                {
                    url: 'images/project2/laptop_4.jpeg',
                    fallback: 'images/project2/laptop_4.jpeg',
                    title: 'Heatsink and Heat Pipe over the CPU',
                    caption: 'The copper heat pipe and metal clamp that press against the processor to draw heat away from it.'
                },
                {
                    url: 'images/project2/laptop_5.jpeg',
                    fallback: 'images/project2/laptop_5.jpeg',
                    title: 'Processor Seated in Its Socket',
                    caption: 'The processor installed on the board after the heatsink was removed, with old thermal paste still visible on its dies.'
                },
                {
                    url: 'images/project2/laptop_6.jpeg',
                    fallback: 'images/project2/laptop_6.jpeg',
                    title: 'Complete Motherboard with Cooling Assembly',
                    caption: 'Full board view showing the fan, heat pipes, RAM slots, ports and connectors, with the tools used for disassembly.'
                },
                {
                    url: 'images/project2/laptop_7.jpeg',
                    fallback: 'images/project2/laptop_7.jpeg',
                    title: 'Motherboard (Portrait View)',
                    caption: 'Another view of the same board showing the layout of the CPU area, memory slots and input/output ports.'
                }
                // Add your other images here: put a comma after the entry above, then copy a block
            ],
            objective: 'There was no pre-set problem statement for this project. Our objective was hands-on discovery: to open a real laptop, identify each major component on the motherboard, understand what it does, and see how the parts work together to compute, store data, stay cool and receive power.',
            sensorsExplained: [
                {
                    name: 'Processor (Intel Core i5-520M)',
                    badge: 'Central Processing Unit',
                    color: '#E5A93C',
                    explanation: 'The brain of the laptop. This is a dual-core mobile processor that runs at about 2.4 GHz (with a boost mode up to roughly 2.9 GHz) and handles four threads at once. Under its metal-edged package are two silicon dies, one for the processing cores and one for graphics and memory control. It executes every program instruction and generates most of the heat on the board.'
                },
                {
                    name: 'CPU Socket (rPGA988)',
                    badge: 'Processor Interface',
                    color: '#38BDF8',
                    explanation: 'A grid of tiny holes into which the processor pins fit. A cam screw and metal clamp lock the chip in place, so it can be replaced without soldering. The socket connects the processor electrically to the rest of the motherboard, carrying power, data and memory signals through hundreds of contact points.'
                },
                {
                    name: 'Cooling System (Heat Pipe, Fins & Fan)',
                    badge: 'Heat Removal',
                    color: '#34D399',
                    explanation: 'A copper plate presses on the processor and a heat pipe carries the heat to a stack of thin metal fins. The fan then blows air across the fins and out of the vent. Without this system the processor would overheat within seconds, slow itself down, or shut the laptop off to protect itself.'
                },
                {
                    name: 'Memory Slots (DDR3 RAM)',
                    badge: 'Working Memory',
                    color: '#A78BFA',
                    explanation: 'Two SO-DIMM slots (DIMM A and DIMM B) hold DDR3 memory sticks. RAM stores the data and programs the processor is using right now, and it is far faster than a hard drive. It is erased when power is lost, and more RAM lets the laptop keep more programs open smoothly.'
                },
                {
                    name: 'Chipset & Storage Connectors',
                    badge: 'Data Traffic Control',
                    color: '#22D3EE',
                    explanation: 'A large support chip next to the drive connectors acts as the traffic controller between the processor and everything else. It manages SATA links for the hard drive and optical drive, USB ports, audio and network connections. The Mini PCIe slots let add-in cards such as Wi-Fi be installed.'
                },
                {
                    name: 'Power Delivery & CMOS Battery',
                    badge: 'Voltage Regulation & Backup',
                    color: '#FB923C',
                    explanation: 'Square coils (inductors) and nearby components form the voltage regulators that turn the battery voltage into the smooth, low voltages the processor needs. A small coin-cell CMOS battery keeps the clock and BIOS settings alive when the laptop is off and unplugged. A fault in this area can stop a laptop from starting at all.'
                },
                {
                    name: 'Input / Output Ports',
                    badge: 'External Connectivity',
                    color: '#F472B6',
                    explanation: 'The left edge of the board carries audio jacks, USB, Ethernet (LAN), VGA and HDMI sockets. These connect the laptop to headphones, storage devices, networks, projectors and TVs, turning the board from an isolated circuit into a usable computer.'
                }
            ],
            outcomes: [
                'Learned to identify the major components of a laptop motherboard and explain the role each one plays.',
                'Understood how heat is generated by the processor and removed through the heat pipe, fins and fan.',
                'Gained practical skills in safe disassembly, handling a processor and socket, and using precision tools.',
                'Built a foundation for troubleshooting, upgrading and repairing computer hardware.'
            ],
            specifications: [
                { label: 'Processor', value: 'Intel Core i5-520M (dual-core, about 2.4 GHz)' },
                { label: 'CPU Socket', value: 'rPGA988 pin grid socket' },
                { label: 'Memory', value: 'DDR3 SO-DIMM, 2 slots (DIMM A and B)' },
                { label: 'Cooling', value: 'Copper heat pipe, metal fins and blower fan' },
                { label: 'Ports', value: 'USB, Ethernet, VGA, HDMI, audio' }
            ]
        },

        'controller': {
            badge: 'PROJECT 02 · ITEM 2 · GAME CONTROLLER TEARDOWN',
            institution: 'Alliance University · Batch 2030',
            title: 'Xbox Wireless Controller: Internal Anatomy',
            tagline: 'An opened game controller showing the main circuit board, thumbsticks, rumble motors and connectors, with each major part labelled.',
            status: 'Opened & Labelled',
            images: [
                {
                    url: 'images/project2/controller_labelled.png',
                    fallback: 'images/project2/controller_labelled.png',
                    title: 'Labelled Internal View',
                    caption: 'Top view of the opened controller with its main parts labelled.'
                },
                {
                    url: 'images/project2/controller_top.png',
                    fallback: 'images/project2/controller_top.png',
                    title: 'Top View',
                    caption: 'Flat top-down view of the circuit board with both shells opened.'
                },
                {
                    url: 'images/project2/controller_side.png',
                    fallback: 'images/project2/controller_side.png',
                    title: 'Side View',
                    caption: 'Side profile showing the thickness of the board and how the thumbsticks and triggers sit between the shells.'
                }
                // Add more images here: put a comma after the entry above, then copy a block
            ],
            objective: 'The aim was to see what is inside a device we use every day: open the controller, identify the main components on its circuit board, and understand how a button press or a thumb movement becomes a signal the console can read.',
            sensorsExplained: [
                {
                    name: 'Main Circuit Board (PCB)',
                    badge: 'Central Board',
                    color: '#34D399',
                    explanation: 'The green board that holds the microcontroller and connects every other part. Thin copper tracks carry power and signals between the chip, the sticks, the buttons, the triggers and the motors.'
                },
                {
                    name: 'Microcontroller',
                    badge: 'Controller Brain',
                    color: '#E5A93C',
                    explanation: 'Reads the state of every button, stick and trigger many times a second, packages the data and sends it wirelessly to the console. It also receives vibration commands from the console and passes them to the motors.'
                },
                {
                    name: 'Thumbsticks',
                    badge: 'Analog Position Sensing',
                    color: '#38BDF8',
                    explanation: 'Each stick moves two small variable resistors (potentiometers), one for left-right and one for up-down. The changing resistance becomes a changing voltage that the microcontroller converts into an exact stick position.'
                },
                {
                    name: 'D-Pad & Button Contacts',
                    badge: 'Switch Contacts',
                    color: '#A78BFA',
                    explanation: 'Pressing a button pushes a rubber pad with a conductive surface onto contacts printed on the board, closing a circuit. The microcontroller detects the closed circuit as a button press.'
                },
                {
                    name: 'Triggers',
                    badge: 'Analog Pressure Sensing',
                    color: '#22D3EE',
                    explanation: 'The triggers measure how far they are pressed, not just on or off. A Hall-effect sensor detects a small magnet moving closer as the trigger travels, giving smooth values for things like acceleration and braking in games.'
                },
                {
                    name: 'Rumble Motors',
                    badge: 'Vibration Feedback',
                    color: '#FB923C',
                    explanation: 'Small motors with off-centre weights spin to shake the controller. The console sends strength commands and the microcontroller drives each motor to produce the vibration you feel.'
                }
            ],
            outcomes: [
                'Identified the main parts inside a game controller and explained what each one does.',
                'Understood how analog inputs (sticks and triggers) differ from digital inputs (buttons).',
                'Saw how one small microcontroller reads many inputs and drives outputs such as vibration.',
                'Connected the sensor ideas from Project 1 to a real everyday device.'
            ],
            specifications: [
                { label: 'Analog Inputs', value: 'Two thumbsticks and two triggers' },
                { label: 'Digital Inputs', value: 'D-pad and buttons (rubber-contact switches)' },
                { label: 'Feedback', value: 'Rumble motors with off-centre weights' },
                { label: 'Connection', value: 'Wireless link to the console' },
                { label: 'Power', value: 'Battery contacts in the rear shell' }
            ]
        },

        'speaker': {
            badge: 'PROJECT 02 · ITEM 3 · SPEAKER TEARDOWN',
            institution: 'Alliance University · Batch 2030',
            title: 'Desktop Speaker: Internal Anatomy',
            tagline: 'An opened desktop speaker showing the cone driver, magnet, voice coil and amplifier board, with each major part labelled.',
            status: 'Opened & Labelled',
            images: [
                {
                    url: 'images/project2/speaker_labelled.png',
                    fallback: 'images/project2/speaker_labelled.png',
                    title: 'Labelled Internal View',
                    caption: 'Top view of the opened speaker with its main parts labelled.'
                },
                {
                    url: 'images/project2/speaker_top.png',
                    fallback: 'images/project2/speaker_top.png',
                    title: 'Top View',
                    caption: 'Flat top-down view of the driver, magnet, amplifier board and wiring.'
                },
                {
                    url: 'images/project2/speaker_side.png',
                    fallback: 'images/project2/speaker_side.png',
                    title: 'Side View',
                    caption: 'Side profile showing the depth of the cone and the magnet behind it.'
                }
                // Add more images here: put a comma after the entry above, then copy a block
            ],
            objective: 'The aim was to find out how a speaker turns an electrical signal into sound: open one up, identify the driver, magnet and amplifier board, and understand how each part helps move the air.',
            sensorsExplained: [
                {
                    name: 'Cone (Diaphragm)',
                    badge: 'Sound Generation',
                    color: '#E5A93C',
                    explanation: 'A light paper or plastic cone that moves back and forth and pushes the air to create sound waves. A bigger movement gives a louder sound, and a faster movement gives a higher pitch.'
                },
                {
                    name: 'Voice Coil',
                    badge: 'Electromagnet',
                    color: '#38BDF8',
                    explanation: 'A coil of thin copper wire attached to the back of the cone. When the audio signal flows through it, it becomes an electromagnet that is pushed and pulled by the fixed magnet, which moves the cone.'
                },
                {
                    name: 'Magnet',
                    badge: 'Fixed Magnetic Field',
                    color: '#A78BFA',
                    explanation: 'A heavy ring magnet fixed at the back of the driver. Its steady magnetic field is what the voice coil pushes against, so a stronger magnet gives a stronger push.'
                },
                {
                    name: 'Surround & Dust Cap',
                    badge: 'Support & Protection',
                    color: '#22D3EE',
                    explanation: 'The flexible rubber or foam surround around the edge lets the cone move freely while holding it centred. The dust cap covers the middle of the cone and keeps dust out of the voice coil.'
                },
                {
                    name: 'Amplifier Board',
                    badge: 'Signal Boosting',
                    color: '#34D399',
                    explanation: 'Takes the weak audio signal from the computer or phone and boosts it with an amplifier chip so it has enough power to move the voice coil. Without it the sound would be too quiet to hear.'
                },
                {
                    name: 'Volume Knob & Wiring',
                    badge: 'Control & Connections',
                    color: '#FB923C',
                    explanation: 'The volume knob is a variable resistor (potentiometer) that raises or lowers the signal level. Copper wires carry power into the board and the amplified signal out to the driver.'
                }
            ],
            outcomes: [
                'Identified the main parts of a speaker and explained what each one does.',
                'Understood how a coil and a magnet work together to turn electricity into motion and then into sound.',
                'Learned why an amplifier is needed between the audio source and the driver.',
                'Saw a real example of an output device, the opposite of the sensors in Project 1.'
            ],
            specifications: [
                { label: 'Driver Type', value: 'Cone driver with ring magnet' },
                { label: 'Signal Path', value: 'Audio input → amplifier board → voice coil → cone' },
                { label: 'Volume Control', value: 'Potentiometer (variable resistor)' },
                { label: 'Wiring', value: 'Copper wires soldered to the board and driver' }
            ]
        },

        'keyboard': {
            badge: 'PROJECT 02 · ITEM 4 · KEYBOARD TEARDOWN',
            institution: 'Alliance University · Batch 2030',
            title: 'Computer Keyboard: Internal Anatomy',
            tagline: 'An opened wired USB keyboard showing the rubber domes, membrane sheet with printed tracks, and the small controller board, with each major part explained.',
            status: 'Opened & Documented',
            images: [
                {
                    url: 'images/project2/keyboard_5.jpeg',
                    fallback: 'images/project2/keyboard_5.jpeg',
                    title: 'Complete Keyboard (Before Opening)',
                    caption: 'The complete wired USB keyboard with all its keys and cable, before it was taken apart.'
                },
                {
                    url: 'images/project2/keyboard_4.jpeg',
                    fallback: 'images/project2/keyboard_4.jpeg',
                    title: 'Opened Keyboard: Membrane Sheet in Place',
                    caption: 'The base case opened with the transparent membrane sheet laid over the rubber domes, and the controller board and USB cable at the top.'
                },
                {
                    url: 'images/project2/keyboard_3.jpeg',
                    fallback: 'images/project2/keyboard_3.jpeg',
                    title: 'Rubber Domes and Membrane Side by Side',
                    caption: 'The membrane lifted off to show the grey rubber domes in the base, with the small controller board and the membrane sheet beside it.'
                },
                {
                    url: 'images/project2/keyboard_1.jpeg',
                    fallback: 'images/project2/keyboard_1.jpeg',
                    title: 'Membrane Sheet with Printed Tracks',
                    caption: 'The thin transparent sheet with black conductive tracks and a round contact point under every key, ending in a flat tail that connects to the board.'
                },
                {
                    url: 'images/project2/keyboard_2.jpeg',
                    fallback: 'images/project2/keyboard_2.jpeg',
                    title: 'Controller Board Close-Up',
                    caption: 'The small brown circuit board with its row and column pins, three lock-indicator LEDs, capacitors and the USB cable wires soldered to it.'
                }
                // Add more images here: put a comma after the entry above, then copy a block
            ],
            objective: 'The aim was to find out how pressing a key becomes a letter on the screen: open a real keyboard, identify its layers and controller board, and understand how a single press is detected.',
            sensorsExplained: [
                {
                    name: 'Keycaps',
                    badge: 'User Input',
                    color: '#E5A93C',
                    explanation: 'Plastic caps that you press with your fingers. Each one sits on a small plunger or scissor mechanism that keeps it level and pushes down on the dome underneath.'
                },
                {
                    name: 'Rubber Domes',
                    badge: 'Spring & Feedback',
                    color: '#A78BFA',
                    explanation: 'Soft grey rubber domes sit under every key in the base. They spring the key back up after a press and give the clicking feel. When pressed, a dome pushes the membrane sheet down onto the contact below it.'
                },
                {
                    name: 'Membrane Sheet & Tracks',
                    badge: 'Switch Matrix',
                    color: '#38BDF8',
                    explanation: 'Thin transparent plastic sheets printed with black conductive tracks and a round contact point under each key. Pressing a key brings two contacts together and closes a circuit at that position. The tracks end in a flat tail that connects to the controller board.'
                },
                {
                    name: 'Controller Board',
                    badge: 'Key Detection',
                    color: '#34D399',
                    explanation: 'A small circuit board with pins marked for rows and columns. It scans the tracks many times a second, finds which key position closed a circuit, converts it into a key code and sends it to the computer.'
                },
                {
                    name: 'Indicator LEDs',
                    badge: 'Status Lights',
                    color: '#22D3EE',
                    explanation: 'Three small green LEDs on the board show the Num Lock, Caps Lock and Scroll Lock status. The controller switches them on and off when the computer or the lock keys change the state.'
                },
                {
                    name: 'USB Cable & Base Case',
                    badge: 'Connection & Support',
                    color: '#FB923C',
                    explanation: 'The USB cable carries power to the keyboard and key data to the computer, and its wires are soldered to the controller board. The black plastic base holds the rubber domes, the membrane and the board in the right place.'
                }
            ],
            outcomes: [
                'Identified the layers and main parts of a keyboard and explained what each one does.',
                'Understood how a switch matrix lets many keys share a few wires.',
                'Learned how a controller board turns a physical press into a key code.',
                'Connected the idea of contact switches to the touch sensor from Project 1.'
            ],
            specifications: [
                { label: 'Type', value: 'Wired USB keyboard' },
                { label: 'Switch Type', value: 'Rubber dome membrane' },
                { label: 'Detection', value: 'Row and column matrix scanning' },
                { label: 'Indicators', value: 'Num, Caps and Scroll Lock LEDs' },
                { label: 'Connection', value: 'USB cable soldered to controller board' }
            ]
        },

        'mouse': {
            badge: 'PROJECT 02 · ITEM 5 · MOUSE TEARDOWN',
            institution: 'Alliance University · Batch 2030',
            title: 'Computer Mouse: Internal Anatomy',
            tagline: 'An opened optical mouse showing the sensor, scroll wheel, click switches and circuit board, with each major part labelled.',
            status: 'Opened & Labelled',
            images: [
                {
                    url: 'images/project2/mouse_labelled.png',
                    fallback: 'images/project2/mouse_labelled.png',
                    title: 'Labelled Internal View',
                    caption: 'Top view of the opened mouse with its main parts labelled.'
                },
                {
                    url: 'images/project2/mouse_top.png',
                    fallback: 'images/project2/mouse_top.png',
                    title: 'Top View',
                    caption: 'Flat top-down view of the circuit board, sensor, switches and scroll wheel.'
                },
                {
                    url: 'images/project2/mouse_side.png',
                    fallback: 'images/project2/mouse_side.png',
                    title: 'Side View',
                    caption: 'Side profile showing how the shell sits above the board and switches.'
                }
                // Add more images here: put a comma after the entry above, then copy a block
            ],
            objective: 'The aim was to find out how a mouse knows where it moves and when a button is pressed: open one up, identify the sensor, switches and circuit board, and understand how each part sends information to the computer.',
            sensorsExplained: [
                {
                    name: 'Optical Sensor',
                    badge: 'Movement Tracking',
                    color: '#E5A93C',
                    explanation: 'An LED lights the surface under the mouse and a tiny camera chip takes thousands of pictures every second. The chip compares each picture with the last one to work out which way and how fast the mouse moved.'
                },
                {
                    name: 'Scroll Wheel & Encoder',
                    badge: 'Rotation Sensing',
                    color: '#38BDF8',
                    explanation: 'The wheel turns a small encoder that counts how many notches pass by. Each notch sends a pulse, and the direction of the pulses tells the computer whether you scrolled up or down.'
                },
                {
                    name: 'Click Microswitches',
                    badge: 'Button Contacts',
                    color: '#A78BFA',
                    explanation: 'A small mechanical switch sits under each button. Pressing the button bends a thin metal leaf inside the switch, which clicks and closes the circuit so the board knows a click happened.'
                },
                {
                    name: 'Circuit Board',
                    badge: 'Controller',
                    color: '#34D399',
                    explanation: 'The small green board holds the controller chip. It reads the sensor, the wheel and the switches, then packs the movement and click data and sends it to the computer.'
                },
                {
                    name: 'Cable',
                    badge: 'Power & Data',
                    color: '#22D3EE',
                    explanation: 'The cable brings power to the mouse and carries its data back to the computer. Inside it are thin copper wires, each with its own job, soldered or plugged into the board.'
                },
                {
                    name: 'Shells & Screws',
                    badge: 'Housing',
                    color: '#FB923C',
                    explanation: 'The top and bottom plastic shells hold every part in the right position and give the mouse its shape. Small screws, often hidden under the feet, hold the two halves together.'
                }
            ],
            outcomes: [
                'Identified the main parts of a mouse and explained what each one does.',
                'Understood how an optical sensor tracks movement without any moving ball.',
                'Compared mechanical contacts (click switches) with the touch sensor from Project 1.',
                'Saw how one small controller chip combines many inputs into one signal for the computer.'
            ],
            specifications: [
                { label: 'Tracking', value: 'Optical (LED light and image sensor)' },
                { label: 'Buttons', value: 'Mechanical microswitches' },
                { label: 'Scrolling', value: 'Wheel with rotary encoder' },
                { label: 'Connection', value: 'Cable to the computer' }
            ]
        },

        'crest': {
            badge: 'PROJECT 03 · HEALTHTECH ACCESSIBILITY',
            institution: 'Alliance University',
            title: 'Crest Health Patient Portal',
            tagline: 'Human-centered patient engagement platform prioritizing appointment clarity, medical record privacy, and WCAG AAA compliance.',
            status: 'Accessible Architecture',
            images: [],
            objective: 'Eliminating healthcare communication friction by delivering a patient portal accessible to individuals with varying visual and physical abilities.',
            overview: 'Crest Health combines high-contrast color palettes, screen reader optimizations, and simplified appointment workflows.',
            outcomes: [
                'Achieved 100% automated accessibility audit scoring against WCAG AAA contrast and focus indicators.',
                'Reduced appointment booking time to under 3 clicks for senior users.'
            ],
            specifications: [
                { label: 'Tech Stack', value: 'HTML5 Semantic, ARIA Roles, Modern CSS Grid' },
                { label: 'Compliance', value: 'WCAG 2.1 AAA Accessibility Standards' }
            ]
        },
        'harbor': {
            badge: 'PROJECT 04 · E-COMMERCE CONVERSION',
            institution: 'Alliance University',
            title: 'Harbor Retail Storefront',
            tagline: 'Mobile-first retail catalog with optimized checkout pathways and progressive image hydration.',
            status: 'Full Prototype',
            images: [],
            objective: 'Architecting a storefront experience that loads under 1 second on cellular networks while maintaining rich visual storytelling.',
            overview: 'Harbor Retail balances brand aesthetics with frictionless add-to-cart dynamics, responsive media queries, and micro-interactions.',
            outcomes: [
                'Optimized mobile navigation drawer and one-thumb product card ergonomics.',
                'Built instant filter and category search without layout shift.'
            ],
            specifications: [
                { label: 'Tech Stack', value: 'JavaScript ES6+, Modern Flexbox/Grid, Web Animations API' },
                { label: 'Performance', value: '98+ Google Lighthouse Performance Score' }
            ]
        },
        'hackathon-1': {
            badge: 'HACKATHON SPRINT 01 · 24-HOUR RAPID MVP',
            institution: 'Alliance University Hackathon 2026',
            title: 'Alliance 24h Rapid Sprint Prototype',
            tagline: 'Conceiving, designing, and coding a functional MVP from scratch under high-intensity 24-hour hackathon constraints.',
            status: 'Finalist Demo',
            images: [],
            objective: 'Tackling rapid ideation, architectural decision-making, and live prototype demonstration within a single sleepless 24-hour sprint.',
            overview: 'Collaborated with team members to prioritize essential features, build functional proof-of-concept logic, and deliver a convincing stage presentation to industry judges.',
            outcomes: [
                'Delivered a fully working demo under extreme time constraints with zero critical bugs during the live pitch.',
                'Mastered rapid team Git workflows, branch merging, and emergency triage.'
            ],
            specifications: [
                { label: 'Event', value: 'Alliance University Annual Tech Hackathon' },
                { label: 'Duration', value: '24 Hours Continuous Coding' }
            ]
        },
        'hackathon-2': {
            badge: 'HACKATHON SPRINT 02 · AI INNOVATION',
            institution: 'Alliance University · AI & ML Society',
            title: 'AI Innovation Challenge Sprint',
            tagline: 'Developing an applied machine learning pipeline and inference interface for smart campus problem statements.',
            status: 'Completed Prototype',
            images: [],
            objective: 'Applying foundational machine learning models to solve automated pattern detection and smart resource allocation challenges on campus.',
            overview: 'Integrated Python machine learning preprocessing with an interactive browser dashboard to visualize prediction probabilities and anomaly detections.',
            outcomes: [
                'Gained practical experience implementing inference endpoints and translating AI model outputs into intuitive UI elements.',
                'Received special recognition for clean technical documentation and presentation.'
            ],
            specifications: [
                { label: 'Focus Area', value: 'Machine Learning, Predictive Analytics, Python' },
                { label: 'Department', value: 'AU Quasar AI & ML Division' }
            ]
        }
    };

    /**
     * Opens the detail modal.
     *  id       : key in itemDetailsDatabase
     *  parentId : (optional) hub to return to, e.g. 'project2'
     */
    window.openItemDetail = function(id, parentId) {
        const item = itemDetailsDatabase[id];
        if (!item) return;

        const modal = document.getElementById('detail-modal');
        const headerMeta = document.getElementById('modal-header-meta');
        const bodyContent = document.getElementById('modal-body-content');

        if (!modal || !headerMeta || !bodyContent) return;

        // Populate Header Meta
        headerMeta.innerHTML = `
            <div class="flex items-center gap-2 mb-1">
                <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/20 font-bold uppercase tracking-wider">
                    ${item.badge}
                </span>
                <span class="text-xs font-mono text-slate-400 hidden sm:inline">
                    · ${item.institution}
                </span>
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-white leading-tight">
                ${item.title}
            </h2>
        `;

        let finalHtml = '';

        if (item.subItems) {
            /* ---------- HUB VIEW (Project 2: list of 5 items) ---------- */
            const readyCount = item.subItems.filter(s => s.ready).length;

            const cardsHtml = item.subItems.map(s => {
                if (s.ready) {
                    return `
                        <button onclick="openItemDetail('${s.id}', '${id}')"
                                class="text-left p-4 rounded-2xl border border-[#1E2328] bg-[#0B0D0E]/80 hover:border-[#E5A93C]/60 transition-all duration-300 flex flex-col gap-3 group">
                            <div class="h-36 rounded-xl overflow-hidden border border-[#1E2328] bg-black relative">
                                <img src="${s.image}"
                                     onerror="this.style.display='none'"
                                     alt="${s.title}"
                                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                <span class="absolute top-2.5 right-2.5 bg-[#0B0D0E]/85 px-2 py-0.5 rounded text-[10px] font-mono text-[#E5A93C] border border-[#1E2328]">
                                    ${s.tag || ''}
                                </span>
                            </div>
                            <div class="text-xs font-mono text-[#E5A93C] font-bold">ITEM ${s.number}</div>
                            <h3 class="text-base font-bold text-white group-hover:text-[#E5A93C] transition-colors leading-snug">${s.title}</h3>
                            <p class="text-xs text-slate-400">${s.desc}</p>
                            <div class="pt-3 border-t border-[#1E2328] flex items-center justify-between">
                                <span class="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Labelled
                                </span>
                                <span class="text-xs font-mono text-[#E5A93C] group-hover:translate-x-1 transition-transform">Open Details ↗</span>
                            </div>
                        </button>
                    `;
                }
                return `
                    <div class="p-4 rounded-2xl border border-dashed border-[#2a3037] bg-[#0B0D0E]/40 flex flex-col gap-3 opacity-70">
                        <div class="h-36 rounded-xl border border-dashed border-[#2a3037] flex items-center justify-center text-slate-500 font-mono text-sm">
                            Coming soon
                        </div>
                        <div class="text-xs font-mono text-slate-500 font-bold">ITEM ${s.number}</div>
                        <h3 class="text-base font-bold text-slate-400 leading-snug">${s.title}</h3>
                        <p class="text-xs text-slate-500">${s.desc}</p>
                        <div class="pt-3 border-t border-[#1E2328]">
                            <span class="text-[11px] font-mono text-slate-500">In progress</span>
                        </div>
                    </div>
                `;
            }).join('');

            finalHtml = `
                <div class="space-y-6">
                    <p class="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                        ${item.tagline}
                    </p>

                    <div class="flex items-center gap-2 text-xs font-mono uppercase text-[#E5A93C] font-semibold pb-3 border-b border-[#1E2328]">
                        <span>${readyCount} of ${item.subItems.length} items completed</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        ${cardsHtml}
                    </div>

                    <div class="pt-4 border-t border-[#1E2328] flex justify-end">
                        <button onclick="closeItemDetail()" class="px-5 py-2.5 rounded-lg bg-[#E5A93C] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#D4982B] transition">
                            Back to Portfolio
                        </button>
                    </div>
                </div>
            `;
        } else {
            /* ---------- NORMAL DETAIL VIEW ---------- */

            // Gallery
            let galleryHtml = '';
            if (item.images && item.images.length > 0) {
                const firstImg = item.images[0];
                galleryHtml = `
                    <!-- Interactive High-Resolution Gallery -->
                    <div class="space-y-4 rounded-2xl bg-[#0B0D0E]/80 border border-[#1E2328] p-4 sm:p-5">
                        <div class="flex items-center justify-between pb-3 border-b border-[#1E2328]">
                            <div class="flex items-center gap-2">
                                <span class="w-2.5 h-2.5 rounded-full bg-[#E5A93C] animate-pulse"></span>
                                <span class="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                                    Project Hardware Gallery (${item.images.length} Photos)
                                </span>
                            </div>
                            <span class="text-[11px] font-mono text-[#E5A93C]">Click thumbnails to switch view</span>
                        </div>

                        <!-- Main Featured Image -->
                        <div class="relative rounded-xl overflow-hidden border border-[#1E2328] bg-black/60 aspect-video sm:aspect-[16/9] flex items-center justify-center">
                            <img id="gallery-main-img"
                                 src="${firstImg.url}"
                                 onerror="this.src='${firstImg.fallback}'"
                                 alt="${firstImg.title}"
                                 class="w-full h-full object-contain sm:object-cover transition-all duration-300">
                            <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 sm:p-5">
                                <h4 id="gallery-img-title" class="text-white font-bold text-sm sm:text-base">
                                    ${firstImg.title}
                                </h4>
                                <p id="gallery-img-caption" class="text-xs text-slate-300 font-mono mt-1">
                                    ${firstImg.caption || ''}
                                </p>
                            </div>
                        </div>

                        <!-- Thumbnail Strip -->
                        <div class="grid grid-cols-3 gap-3 pt-1">
                            ${item.images.map((img, idx) => `
                                <button onclick="selectGalleryPhoto(${idx}, '${id}')"
                                        id="gallery-thumb-${idx}"
                                        class="gallery-thumb rounded-lg overflow-hidden border ${idx === 0 ? 'border-[#E5A93C] ring-2 ring-[#E5A93C]/40' : 'border-[#1E2328] opacity-70 hover:opacity-100'} transition-all duration-200 aspect-video relative group bg-black">
                                    <img src="${img.url}"
                                         onerror="this.src='${img.fallback}'"
                                         alt="${img.title}"
                                         class="w-full h-full object-cover group-hover:scale-105 transition-transform">
                                    <span class="absolute bottom-1 right-1 bg-black/80 text-[10px] font-mono px-1.5 py-0.5 rounded text-white border border-white/10">
                                        Photo ${idx + 1}
                                    </span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            // Working procedures / parts breakdown
            let sensorsHtml = '';
            if (item.sensorsExplained) {
                sensorsHtml = `
                    <div class="space-y-4">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-mono uppercase tracking-widest text-[#E5A93C]">Technical Working Procedures</span>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            ${item.sensorsExplained.map(s => `
                                <div class="p-4 rounded-xl border border-[#1E2328] bg-[#0B0D0E]/90 space-y-2 hover:border-[#E5A93C]/40 transition">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold" style="color: ${s.color}; background: ${s.color}15; border: 1px solid ${s.color}35;">
                                            ${s.badge}
                                        </span>
                                    </div>
                                    <h4 class="font-bold text-sm text-white">${s.name}</h4>
                                    <p class="text-xs text-slate-300 leading-relaxed">
                                        ${s.explanation}
                                    </p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            // Objective
            const objectiveHtml = item.objective ? `
                <div class="p-5 rounded-xl border border-[#1E2328] bg-[#0B0D0E]/60 space-y-2">
                    <div class="flex items-center gap-2 text-xs font-mono uppercase text-[#E5A93C] font-semibold">
                        <span>💡 Project Purpose &amp; Focus</span>
                    </div>
                    <p class="text-sm text-slate-300 leading-relaxed">
                        ${item.objective}
                    </p>
                </div>
            ` : '';

            // Outcomes
            let outcomesHtml = '';
            if (item.outcomes && item.outcomes.length > 0) {
                outcomesHtml = `
                    <div class="space-y-3">
                        <div class="flex items-center gap-2 text-xs font-mono uppercase text-emerald-400 font-semibold">
                            <span>🎯 Key Outcomes &amp; Engineering Competencies Gained</span>
                        </div>
                        <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
                            ${item.outcomes.map(out => `
                                <li class="flex items-start gap-2.5 p-3 rounded-lg bg-[#0B0D0E]/80 border border-[#1E2328]">
                                    <span class="text-emerald-400 font-bold">✓</span>
                                    <span>${out}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                `;
            }

            // Specifications
            let specsHtml = '';
            if (item.specifications && item.specifications.length > 0) {
                specsHtml = `
                    <div class="space-y-3 pt-2">
                        <span class="text-xs font-mono uppercase text-slate-400 font-semibold">Technical Specifications &amp; Parameters</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                            ${item.specifications.map(spec => `
                                <div class="p-3 rounded-lg bg-[#0B0D0E]/70 border border-[#1E2328] flex justify-between items-center">
                                    <span class="text-slate-400">${spec.label}:</span>
                                    <span class="text-white font-bold text-right">${spec.value}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            // Footer buttons: "Back to Project 2" only when opened from the hub
            const backToHubBtn = parentId ? `
                <button onclick="openItemDetail('${parentId}')" class="px-5 py-2.5 rounded-lg border border-[#E5A93C]/50 text-[#E5A93C] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#E5A93C]/10 transition">
                    ← Back to Project 2
                </button>
            ` : '';

            finalHtml = `
                <div class="space-y-6">
                    <p class="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                        ${item.tagline}
                    </p>

                    ${galleryHtml}
                    ${objectiveHtml}
                    ${sensorsHtml}
                    ${outcomesHtml}
                    ${specsHtml}

                    <div class="pt-4 border-t border-[#1E2328] flex flex-wrap justify-between gap-3">
                        ${backToHubBtn || '<span></span>'}
                        <button onclick="closeItemDetail()" class="px-5 py-2.5 rounded-lg bg-[#E5A93C] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#D4982B] transition">
                            Back to Portfolio
                        </button>
                    </div>
                </div>
            `;
        }

        bodyContent.innerHTML = finalHtml;

        // Reveal modal with animation
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100', 'pointer-events-auto');
        const container = document.getElementById('modal-container');
        if (container) {
            container.classList.remove('scale-95');
            container.classList.add('scale-100');
            container.scrollTop = 0; // always start at the top when switching pages
        }
        document.body.style.overflow = 'hidden';
    };

    window.closeItemDetail = function() {
        const modal = document.getElementById('detail-modal');
        const container = document.getElementById('modal-container');
        if (!modal) return;

        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.classList.remove('opacity-100', 'pointer-events-auto');
        if (container) {
            container.classList.add('scale-95');
            container.classList.remove('scale-100');
        }
        document.body.style.overflow = '';
    };

    // Switch image in gallery
    window.selectGalleryPhoto = function(index, itemId) {
        const item = itemDetailsDatabase[itemId];
        if (!item || !item.images || !item.images[index]) return;

        const imgData = item.images[index];
        const mainImg = document.getElementById('gallery-main-img');
        const titleEl = document.getElementById('gallery-img-title');
        const captionEl = document.getElementById('gallery-img-caption');

        if (mainImg) {
            mainImg.style.opacity = '0.3';
            setTimeout(() => {
                mainImg.src = imgData.url;
                mainImg.onerror = () => { mainImg.src = imgData.fallback; };
                mainImg.alt = imgData.title;
                mainImg.style.opacity = '1';
            }, 150);
        }

        if (titleEl) titleEl.textContent = imgData.title;
        if (captionEl) captionEl.textContent = imgData.caption || '';

        // Update active thumbnail borders
        document.querySelectorAll('.gallery-thumb').forEach((thumb, idx) => {
            if (idx === index) {
                thumb.className = 'gallery-thumb rounded-lg overflow-hidden border border-[#E5A93C] ring-2 ring-[#E5A93C]/40 transition-all duration-200 aspect-video relative group bg-black opacity-100';
            } else {
                thumb.className = 'gallery-thumb rounded-lg overflow-hidden border border-[#1E2328] opacity-70 hover:opacity-100 transition-all duration-200 aspect-video relative group bg-black';
            }
        });
    };

    // Close on backdrop click or ESC key
    const detailModal = document.getElementById('detail-modal');
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) {
                window.closeItemDetail();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeItemDetail();
        }
    });

    console.log('⚡ Engineering 3D Matrix & Neural Lattice Engine Active with Dedicated Modal System.');

});
