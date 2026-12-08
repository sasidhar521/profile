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
    const itemDetailsDatabase = window.itemDetailsDatabase = {
        /* ==================================================================
           PROJECT 1 HUB: sensor cards (22 slots, the rest show "Coming soon").
           To add a card later: add an entry to subItems (ready: true) and a
           matching detail entry below with the same id.
           ================================================================== */
        'sensors': {
            badge: 'PROJECT 01 · EMBEDDED SYSTEMS & HARDWARE',
            institution: 'Alliance University · Batch 2030',
            title: 'Sensor Lab: Hands-On Study of 22 Sensors',
            tagline: 'Twenty-two sensors wired, tested and explained on an Arduino UNO R4 Minima. Pick a sensor below to see its photos, how it works and what it can measure.',
            hubLabel: 'Project 1',
            total: 22,
            subItems: [
                { id: 's-ultrasonic', number: 1, ready: true, title: 'Ultrasonic Sensor', desc: 'Measures distance using the echo of a 40 kHz sound burst.', image: 'images/project1/ultrasonic_JPG.jpeg', tag: '2 Photos' },
                { id: 's-tracking', number: 2, ready: true, title: 'Tracking Module', desc: 'Infrared reflection module that detects a surface or object.', image: 'images/project1/Tracking_module_1.jpeg', tag: '3 Photos' },
                { id: 's-touch', number: 3, ready: true, title: 'Touch Sensor', desc: 'Capacitive touch pad that senses a finger without pressure.', image: 'images/project1/Touch_1.jpeg', tag: '2 Photos' },
                { id: 's-temperature', number: 4, ready: true, title: 'Temperature & Humidity Sensor', desc: 'DHT11 digital sensor for air temperature and humidity.', image: 'images/project1/Temperature_1.jpeg', tag: '2 Photos' },
                { id: 's-speed', number: 5, ready: true, title: 'Speed Sensor', desc: 'Slotted infrared sensor that counts pulses to measure speed.', image: 'images/project1/Speed_1.jpeg', tag: '2 Photos' },
                { id: 's-soil', number: 6, ready: true, title: 'Soil Moisture Sensor', desc: 'Probe that senses how wet the soil is from its resistance.', image: 'images/project1/soilmoisture_JPG.jpeg', tag: '2 Photos' },
                { id: 's-voltage', number: 7, ready: true, title: 'Voltage Sensor', desc: 'Scales a DC voltage down so Arduino can read it safely.', image: 'images/project1/Voltage_1.jpeg', tag: '2 Photos' },
                { id: 's-vibration', number: 8, ready: true, title: 'Vibration Sensor', desc: 'Switch module that detects shaking and knocks.', image: 'images/project1/Vibration_1.jpeg', tag: '2 Photos' },
                { id: 's-hall', number: 9, ready: true, title: 'Linear Magnetic Hall Sensor', desc: 'Senses magnetic field strength and polarity.', image: 'images/project1/magnetuc_hallineear_JPG.jpeg', tag: '1 Photo' },
                { id: 's-laser', number: 10, ready: true, title: 'Laser Module', desc: 'Red laser diode module switched on and off by Arduino.', image: 'images/project1/Lazer_1.jpeg', tag: '2 Photos' },
                { id: 's-clipper', number: 11, ready: true, title: 'Clipper Circuit', desc: 'Diode circuit that cuts off part of a waveform, checked on an oscilloscope.', image: 'images/project1/clipper_setup.jpeg', tag: '4 Photos' }
            ]
        },

        's-ultrasonic': {
            badge: 'PROJECT 01 · SENSOR 1 · ULTRASONIC DISTANCE',
            institution: 'Alliance University · Batch 2030',
            title: 'Ultrasonic Sensor (HC-SR04)',
            tagline: 'Measuring distance with sound: a 40 kHz burst goes out, and the time the echo takes to return becomes a distance.',
            status: 'Calibrated & Tested',
            images: [
                {
                    url: 'images/project1/ultrasonic.JPG.jpeg',
                    fallback: 'images/project1/ultrasonic_JPG.jpeg',
                    title: 'Ultrasonic Distance Alert Circuit',
                    caption: 'HC-SR04 on the breadboard with a red LED, resistor and buzzer, all wired to the Arduino UNO R4 Minima.'
                },
                {
                    url: 'images/project1/ultrasonic_1.jpeg',
                    fallback: 'images/project1/ultrasonic_1.jpeg',
                    title: 'Ultrasonic Sensor with LED Indicator',
                    caption: 'Jumper wires carry VCC, GND, Trig and Echo between the sensor and the Arduino, with an LED as the output.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was hands-on discovery: to see how a sensor can measure distance using sound, and to turn that distance into a visible and audible alert.',
            sensorsExplained: [
                {
                    name: 'Transmitter & Receiver',
                    badge: 'Piezo Transducers',
                    color: '#E5A93C',
                    explanation: 'The two metal cylinders on the front are a speaker and a microphone for ultrasound. One sends out a 40 kHz burst that humans cannot hear, and the other listens for the echo bouncing back from an obstacle.'
                },
                {
                    name: 'Trig & Echo Pins',
                    badge: 'Time-of-Flight Measurement',
                    color: '#38BDF8',
                    explanation: 'Arduino sends a 10 microsecond pulse to Trig. The sensor then raises Echo for as long as the sound takes to go out and come back. Distance = (time x speed of sound) / 2.'
                },
                {
                    name: 'LED & Buzzer Alert',
                    badge: 'Output Response',
                    color: '#34D399',
                    explanation: 'The Arduino compares the measured distance with a limit. When an object is closer than the limit, it switches on the red LED and the buzzer, like a parking sensor.'
                }
            ],
            outcomes: [
                'Understood how time of flight of sound is converted into a distance reading.',
                'Learned to wire and trigger a sensor that uses separate Trig and Echo pins.',
                'Built a working proximity alert using an LED, a resistor and a buzzer.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '5V DC' },
                { label: 'Range', value: '2 cm to 400 cm' },
                { label: 'Frequency', value: '40 kHz' },
                { label: 'Trigger Pulse', value: '10 microseconds' }
            ]
        },

        's-tracking': {
            badge: 'PROJECT 01 · SENSOR 2 · TRACKING MODULE',
            institution: 'Alliance University · Batch 2030',
            title: 'Tracking Module (Infrared Reflective)',
            tagline: 'An infrared emitter and receiver pair that notices when a surface or object reflects its light back.',
            status: 'Tested & Verified',
            images: [
                {
                    url: 'images/project1/Tracking_module_1.jpeg',
                    fallback: 'images/project1/Tracking_module_1.jpeg',
                    title: 'Tracking Module Test Setup',
                    caption: 'The module wired to the Arduino UNO R4 Minima, with an external LED and resistor as the output indicator.'
                },
                {
                    url: 'images/project1/Tracking_modul_2e.jpeg',
                    fallback: 'images/project1/Tracking_modul_2e.jpeg',
                    title: 'Module Indicator LED Responding',
                    caption: 'The status LED on the module changes as the object comes into range of the infrared beam.'
                },
                {
                    url: 'images/project1/Tracking_module_3.jpeg',
                    fallback: 'images/project1/Tracking_module_3.jpeg',
                    title: 'Detection Switches the Output LED',
                    caption: 'When the module detects a reflection, the Arduino turns the external LED on.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to find out how a small module can tell a light surface from a dark one or an object from empty space, the idea behind line-following robots.',
            sensorsExplained: [
                {
                    name: 'IR Emitter & Receiver',
                    badge: 'Optical Reflection',
                    color: '#E5A93C',
                    explanation: 'An infrared LED sends out invisible light. A photodiode or phototransistor next to it measures how much comes back. Light surfaces reflect a lot, dark surfaces reflect very little.'
                },
                {
                    name: 'Comparator & Sensitivity Knob',
                    badge: 'Threshold Setting',
                    color: '#38BDF8',
                    explanation: 'An onboard comparator chip compares the received signal with a level set by the blue potentiometer. Turning the knob changes how strong the reflection must be before the module reacts.'
                },
                {
                    name: 'Digital Output & Indicator LED',
                    badge: 'Logic Signal',
                    color: '#34D399',
                    explanation: 'The output pin switches between HIGH and LOW when a detection happens, and a small LED on the board shows the same state. The Arduino reads this pin to decide what to do next.'
                }
            ],
            outcomes: [
                'Understood how reflected infrared light is turned into a digital signal.',
                'Learned to tune detection sensitivity with the on-board potentiometer.',
                'Built the sensing foundation for line-following and obstacle-avoiding robots.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' },
                { label: 'Output', value: 'Digital (HIGH / LOW)' },
                { label: 'Sensitivity', value: 'Adjustable by potentiometer' },
                { label: 'Detection Range', value: 'Short range, depends on surface colour' }
            ]
        },

        's-touch': {
            badge: 'PROJECT 01 · SENSOR 3 · CAPACITIVE TOUCH',
            institution: 'Alliance University · Batch 2030',
            title: 'Touch Sensor (Capacitive TTP223)',
            tagline: 'A touch pad that senses the electrical effect of a finger, with no moving parts and no pressure needed.',
            status: 'Tested & Verified',
            images: [
                {
                    url: 'images/project1/Touch_1.jpeg',
                    fallback: 'images/project1/Touch_1.jpeg',
                    title: 'Touch Sensor Module Connected to Arduino',
                    caption: 'The round touch pad with its three wires (power, ground, signal) going to the Arduino UNO R4 Minima.'
                },
                {
                    url: 'images/project1/Touch_2.jpeg',
                    fallback: 'images/project1/Touch_2.jpeg',
                    title: 'Finger Touch Turns the LED On',
                    caption: 'Touching the pad changes the output state, and the Arduino lights the blue LED.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to see how a surface can detect a touch electronically, as used in touch lamps, lift buttons and phone screens.',
            sensorsExplained: [
                {
                    name: 'Touch Pad Electrode',
                    badge: 'Capacitance Sensing',
                    color: '#34D399',
                    explanation: 'The concentric rings are a copper electrode that holds a tiny electric charge. A finger nearby changes the capacitance of the pad, because the human body can store charge.'
                },
                {
                    name: 'TTP223 Controller IC',
                    badge: 'Signal Processing',
                    color: '#E5A93C',
                    explanation: 'The small chip on the back watches the capacitance. When it sees the change caused by a finger, it outputs a clean, debounced digital pulse, so no extra filtering code is needed.'
                },
                {
                    name: 'Output & LED Response',
                    badge: 'Digital Signal',
                    color: '#38BDF8',
                    explanation: 'The signal pin goes HIGH on touch and LOW when released. The Arduino reads it and switches the blue LED, showing the touch in real time.'
                }
            ],
            outcomes: [
                'Understood how capacitance change is used to detect touch.',
                'Saw why a touch IC gives a stable output without mechanical switch bounce.',
                'Connected the idea to everyday touch buttons and screens.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '2.0V to 5.5V DC' },
                { label: 'Response Time', value: 'Under 60 ms in fast mode' },
                { label: 'Output', value: 'Digital (HIGH on touch)' },
                { label: 'Pins', value: 'VCC, GND, Signal' }
            ]
        },

        's-temperature': {
            badge: 'PROJECT 01 · SENSOR 4 · TEMPERATURE & HUMIDITY',
            institution: 'Alliance University · Batch 2030',
            title: 'Temperature & Humidity Sensor (DHT11)',
            tagline: 'A digital sensor that reports air temperature and relative humidity over a single data wire.',
            status: 'Reading Verified',
            images: [
                {
                    url: 'images/project1/Temperature_1.jpeg',
                    fallback: 'images/project1/Temperature_1.jpeg',
                    title: 'DHT11 Module Wired to Arduino',
                    caption: 'The blue DHT11 module connected through a breadboard to power, ground and a digital pin on the Arduino UNO R4 Minima.'
                },
                {
                    url: 'images/project1/Temperature_2.jpeg',
                    fallback: 'images/project1/Temperature_2.jpeg',
                    title: 'DHT11 Close-Up with Wiring',
                    caption: 'Another view of the sensor module and its three jumper wires: supply, ground and data.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to learn how a small, cheap sensor measures two different things (temperature and humidity) and sends both to the Arduino as numbers.',
            sensorsExplained: [
                {
                    name: 'Thermistor (Temperature)',
                    badge: 'Resistance vs Temperature',
                    color: '#FB923C',
                    explanation: 'Inside the blue case is a thermistor, a resistor whose value changes with temperature. The chip measures that change and converts it into degrees Celsius.'
                },
                {
                    name: 'Capacitive Humidity Element',
                    badge: 'Moisture Sensing',
                    color: '#38BDF8',
                    explanation: 'Two electrodes with a moisture-absorbing layer between them form a small capacitor. More humidity in the air changes the capacitance, which the chip converts into relative humidity.'
                },
                {
                    name: 'Single-Wire Digital Output',
                    badge: 'Data Protocol',
                    color: '#34D399',
                    explanation: 'A small chip inside does the conversion and sends both readings to the Arduino over one data pin as a stream of timed pulses, which a library decodes into numbers.'
                }
            ],
            outcomes: [
                'Understood how one module can sense two physical quantities.',
                'Learned how a digital sensor sends data over a single wire.',
                'Gained experience reading environmental data for monitoring projects.'
            ],
            specifications: [
                { label: 'Temperature Range', value: '0 C to 50 C (about +/- 2 C)' },
                { label: 'Humidity Range', value: '20% to 90% RH (about +/- 5%)' },
                { label: 'Sampling Rate', value: 'About 1 reading per second' },
                { label: 'Operating Voltage', value: '3.3V to 5.5V DC' }
            ]
        },

        's-speed': {
            badge: 'PROJECT 01 · SENSOR 5 · SPEED SENSOR',
            institution: 'Alliance University · Batch 2030',
            title: 'Speed Sensor (Slotted Infrared)',
            tagline: 'A U-shaped sensor that counts every time something passes through its slot, which gives rotational speed.',
            status: 'Tested & Verified',
            images: [
                {
                    url: 'images/project1/Speed_1.jpeg',
                    fallback: 'images/project1/Speed_1.jpeg',
                    title: 'Speed Sensor Slot Test',
                    caption: 'The slotted module wired to the Arduino, with its green LED showing the output state.'
                },
                {
                    url: 'images/project1/Speed_2.jpeg',
                    fallback: 'images/project1/Speed_2.jpeg',
                    title: 'Beam Interrupted in the Slot',
                    caption: 'Placing an object in the slot blocks the infrared beam and the output changes.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to see how motors and wheels can be measured: a disc with holes spins through the slot, and every interruption becomes a pulse that Arduino can count.',
            sensorsExplained: [
                {
                    name: 'IR LED & Phototransistor Slot',
                    badge: 'Beam Interruption',
                    color: '#E5A93C',
                    explanation: 'An infrared LED sits on one arm of the U and a light detector on the other. As long as the beam is clear the detector conducts. Anything passing through the slot blocks the beam.'
                },
                {
                    name: 'Comparator Board',
                    badge: 'Clean Pulse Output',
                    color: '#38BDF8',
                    explanation: 'A comparator chip turns the weak detector signal into a sharp HIGH or LOW pulse, and an on-board LED shows the state.'
                },
                {
                    name: 'Pulse Counting for RPM',
                    badge: 'Speed Calculation',
                    color: '#34D399',
                    explanation: 'The Arduino counts pulses over a fixed time. With a disc that has N slots, RPM = (pulses / N) x (60 / seconds).'
                }
            ],
            outcomes: [
                'Understood how interrupting a light beam produces countable pulses.',
                'Learned the pulse-to-RPM calculation used in motor speed measurement.',
                'Saw how the same idea is used in encoders and wheel counters for robots.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' },
                { label: 'Output', value: 'Digital pulse on every interruption' },
                { label: 'Detection', value: 'Infrared beam break' },
                { label: 'Pins', value: 'VCC, GND, Output' }
            ]
        },

        's-soil': {
            badge: 'PROJECT 01 · SENSOR 6 · SOIL MOISTURE',
            institution: 'Alliance University · Batch 2030',
            title: 'Soil Moisture Sensor',
            tagline: 'A two-prong probe that measures how wet the soil is, the sensor behind automatic plant watering.',
            status: 'Calibrated & Tested',
            images: [
                {
                    url: 'images/project1/soilmoisture_JPG.jpeg',
                    fallback: 'images/project1/soilmoisture_JPG.jpeg',
                    title: 'Soil Moisture Probe Test',
                    caption: 'The probe and its control board connected to the Arduino, with an LED on the breadboard as the output.'
                },
                {
                    url: 'images/project1/soil_moistture_JPG.jpeg',
                    fallback: 'images/project1/soil_moistture_JPG.jpeg',
                    title: 'Probe Prongs and Wiring',
                    caption: 'Close view of the fork-shaped probe held for testing, with power, ground and signal wires to the board.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to learn how water content can be measured electrically, and to turn that reading into an on/off decision such as switching an LED or a pump.',
            sensorsExplained: [
                {
                    name: 'Two-Prong Probe',
                    badge: 'Resistance Sensing',
                    color: '#E5A93C',
                    explanation: 'Two exposed metal prongs act as electrodes. Wet soil conducts electricity better, so the resistance between the prongs drops as moisture rises.'
                },
                {
                    name: 'Comparator Control Board',
                    badge: 'Analog & Digital Output',
                    color: '#38BDF8',
                    explanation: 'The board converts the probe signal into an analog output (A0) and, with a potentiometer threshold, a digital output (D0) that flips when the soil is wet or dry enough.'
                },
                {
                    name: 'LED Response',
                    badge: 'Visual Feedback',
                    color: '#34D399',
                    explanation: 'The Arduino reads the sensor and switches the LED according to the moisture level, standing in for a pump or an alarm in a real irrigation system.'
                }
            ],
            outcomes: [
                'Understood how soil water content changes electrical resistance.',
                'Learned to use both analog readings and a digital threshold output.',
                'Saw how this sensor fits into smart irrigation and agriculture projects.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' },
                { label: 'Outputs', value: 'Analog (A0) and Digital (D0)' },
                { label: 'Probe Type', value: 'Two-prong resistive probe' },
                { label: 'Threshold', value: 'Adjustable by potentiometer' }
            ]
        },

        's-voltage': {
            badge: 'PROJECT 01 · SENSOR 7 · VOLTAGE SENSOR',
            institution: 'Alliance University · Batch 2030',
            title: 'Voltage Sensor Module (0-25V DC)',
            tagline: 'A voltage divider on a small board that lets a 5V Arduino safely measure a higher DC voltage such as a battery.',
            status: 'Reading Verified',
            images: [
                {
                    url: 'images/project1/Voltage_1.jpeg',
                    fallback: 'images/project1/Voltage_1.jpeg',
                    title: 'Measuring a 9V Battery',
                    caption: 'The battery leads are connected to the blue screw terminal while the signal and ground wires go to the Arduino UNO R4 Minima.'
                },
                {
                    url: 'images/project1/Voltage_2.jpeg',
                    fallback: 'images/project1/Voltage_2.jpeg',
                    title: 'Battery Connected to the Terminal',
                    caption: 'Another view of the 9V battery connection during the voltage measurement test.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to find out how a microcontroller that only accepts 0 to 5V on its pins can measure a higher voltage without being damaged.',
            sensorsExplained: [
                {
                    name: 'Screw Terminal Input',
                    badge: 'Measurement Input',
                    color: '#38BDF8',
                    explanation: 'The blue terminal block takes the positive and negative wires of the source being measured, here a 9V battery, so no soldering is needed.'
                },
                {
                    name: 'Resistor Voltage Divider',
                    badge: 'Voltage Scaling',
                    color: '#E5A93C',
                    explanation: 'Two resistors on the board divide the input voltage by 5. A 25V input becomes 5V at the output, which is safe for the Arduino analog pin.'
                },
                {
                    name: 'Analog Reading & Calculation',
                    badge: 'ADC Conversion',
                    color: '#34D399',
                    explanation: 'The Arduino reads the scaled voltage with its analog-to-digital converter, then multiplies by 5 in code to get the real voltage: Vin = Vout x 5.'
                }
            ],
            outcomes: [
                'Understood how a voltage divider scales a voltage down for safe measurement.',
                'Learned to convert an ADC reading back into a real voltage.',
                'Gained the basis for battery monitoring in robots and power projects.'
            ],
            specifications: [
                { label: 'Input Range', value: '0 to 25V DC' },
                { label: 'Divider Ratio', value: '5 : 1' },
                { label: 'Output', value: 'Analog, 0 to 5V' },
                { label: 'Resolution', value: 'About 0.024V per step (10-bit ADC)' }
            ]
        },

        's-vibration': {
            badge: 'PROJECT 01 · SENSOR 8 · VIBRATION SENSOR',
            institution: 'Alliance University · Batch 2030',
            title: 'Vibration Sensor Module',
            tagline: 'A shock switch on a small board that detects shaking, tapping and knocks and reports them as a digital signal.',
            status: 'Tested & Verified',
            images: [
                {
                    url: 'images/project1/Vibration_1.jpeg',
                    fallback: 'images/project1/Vibration_1.jpeg',
                    title: 'Vibration Sensor Test Setup',
                    caption: 'The module held by hand and wired to the Arduino UNO R4 Minima, with an LED as the output.'
                },
                {
                    url: 'images/project1/Vibration_2.jpeg',
                    fallback: 'images/project1/Vibration_2.jpeg',
                    title: 'Vibration Triggers the LED',
                    caption: 'Shaking the module makes its indicator light up and the Arduino switches the blue LED on.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to see how a device can feel a knock or shake, the idea used in alarms, tamper detection and machine monitoring.',
            sensorsExplained: [
                {
                    name: 'Vibration Switch Element',
                    badge: 'Mechanical Sensing',
                    color: '#E5A93C',
                    explanation: 'A small spring-type switch opens and closes rapidly when the module is shaken. It is the part that physically feels the vibration.'
                },
                {
                    name: 'Comparator & Sensitivity Knob',
                    badge: 'Threshold Setting',
                    color: '#38BDF8',
                    explanation: 'An onboard comparator cleans up the signal. The blue potentiometer sets how strong a vibration must be to count, so the module can be tuned from very sensitive to hard to trigger.'
                },
                {
                    name: 'Digital Output & Indicator',
                    badge: 'Logic Signal',
                    color: '#34D399',
                    explanation: 'The output pin changes state on vibration and a small LED on the board lights up. The Arduino reads the pin and switches the external LED.'
                }
            ],
            outcomes: [
                'Understood how a mechanical switch and a comparator detect vibration.',
                'Learned to tune sensitivity so the sensor ignores small background movement.',
                'Saw uses in anti-theft alarms, knock detection and equipment monitoring.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' },
                { label: 'Output', value: 'Digital (HIGH / LOW)' },
                { label: 'Sensitivity', value: 'Adjustable by potentiometer' },
                { label: 'Indicator', value: 'On-board LED' }
            ]
        },

        's-hall': {
            badge: 'PROJECT 01 · SENSOR 9 · LINEAR MAGNETIC HALL',
            institution: 'Alliance University · Batch 2030',
            title: 'Linear Magnetic Hall Sensor (HW-484)',
            tagline: 'A sensor that turns the strength of a magnetic field into a voltage, so it can tell how close a magnet is.',
            status: 'Tested & Verified',
            images: [
                {
                    url: 'images/project1/magnetuc_hallineear_JPG.jpeg',
                    fallback: 'images/project1/magnetuc_hallineear_JPG.jpeg',
                    title: 'Hall Sensor Reacting to a Magnet',
                    caption: 'A bar magnet brought close to the three-legged Hall element, with the module LED lit and the sensitivity knob being adjusted.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to see how an invisible magnetic field can be measured electrically, as used in position sensors, speed sensors and current sensors.',
            sensorsExplained: [
                {
                    name: 'Linear Hall Element',
                    badge: 'Hall Effect',
                    color: '#E5A93C',
                    explanation: 'The small black three-legged part produces a voltage that changes in proportion to the magnetic field passing through it. A stronger field, or a different pole, gives a different output voltage.'
                },
                {
                    name: 'Analog & Digital Outputs',
                    badge: 'AO and DO Pins',
                    color: '#38BDF8',
                    explanation: 'The analog pin (AO) gives the field strength as a changing voltage. A comparator and the blue potentiometer also create a digital pin (DO) that switches when the field passes a chosen level.'
                },
                {
                    name: 'Magnet Polarity',
                    badge: 'Direction Sensing',
                    color: '#34D399',
                    explanation: 'Because the sensor is linear, the reading moves up or down depending on which pole of the magnet faces it, so it can show direction as well as strength.'
                }
            ],
            outcomes: [
                'Understood how the Hall effect converts a magnetic field into a voltage.',
                'Learned the difference between the analog reading and the digital threshold output.',
                'Saw uses in contactless position, speed and current measurement.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' },
                { label: 'Outputs', value: 'Analog (AO) and Digital (DO)' },
                { label: 'Sensing', value: 'Magnetic field strength and polarity' },
                { label: 'Threshold', value: 'Adjustable by potentiometer' }
            ]
        },

        's-laser': {
            badge: 'PROJECT 01 · SENSOR 10 · LASER MODULE',
            institution: 'Alliance University · Batch 2030',
            title: 'Laser Module (Red Laser Diode)',
            tagline: 'A red laser diode on a small board that Arduino can switch on and off, used for beams, pointers and break-beam sensing.',
            status: 'Tested & Verified',
            images: [
                {
                    url: 'images/project1/Lazer_1.jpeg',
                    fallback: 'images/project1/Lazer_1.jpeg',
                    title: 'Laser Module Emitting a Red Beam',
                    caption: 'The module powered from the Arduino UNO R4 Minima, projecting a bright red line onto the table.'
                },
                {
                    url: 'images/project1/Lazer_2.jpeg',
                    fallback: 'images/project1/Lazer_2.jpeg',
                    title: 'Laser Module Wiring',
                    caption: 'Three jumper wires connect the signal, power and ground pins of the module to the Arduino.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to learn how a laser diode is controlled by a microcontroller, and how a narrow beam can be used with a light detector to sense objects crossing it.',
            sensorsExplained: [
                {
                    name: 'Laser Diode',
                    badge: 'Light Emission',
                    color: '#F472B6',
                    explanation: 'The brass barrel holds a laser diode with a small lens. It produces a narrow, bright red beam of a single wavelength that stays tight over long distances.'
                },
                {
                    name: 'Control Pin',
                    badge: 'On / Off Switching',
                    color: '#38BDF8',
                    explanation: 'The Arduino sets the signal pin HIGH to turn the beam on and LOW to turn it off. It can also be pulsed to send simple signals.'
                },
                {
                    name: 'Break-Beam Use',
                    badge: 'Application',
                    color: '#34D399',
                    explanation: 'Pointed at a light-sensing module such as an LDR, the beam forms a tripwire. When something crosses it, the detector output changes and the Arduino reacts.'
                }
            ],
            outcomes: [
                'Learned to control a laser module from an Arduino digital pin.',
                'Understood the idea of a break-beam sensor for counting and security.',
                'Practised laser safety: never point the beam at eyes or reflective surfaces.'
            ],
            specifications: [
                { label: 'Operating Voltage', value: '5V DC' },
                { label: 'Colour', value: 'Red (about 650 nm)' },
                { label: 'Control', value: 'Digital on / off' },
                { label: 'Safety', value: 'Never look directly into the beam' }
            ]
        },

        's-clipper': {
            badge: 'PROJECT 01 · CARD 11 · CLIPPER CIRCUIT',
            institution: 'Alliance University · Batch 2030',
            title: 'Clipper Circuit (Diode Wave Clipper)',
            tagline: 'A diode circuit that cuts off the part of a waveform above or below a chosen voltage, tested with a function generator and an oscilloscope.',
            status: 'Tested on the Bench',
            images: [
                {
                    url: 'images/project1/clipper_setup.jpeg',
                    fallback: 'images/project1/clipper_setup.jpeg',
                    title: 'Clipper Circuit Test Setup',
                    caption: 'The oscilloscope, DC power supply and function generator on the bench, connected to the breadboard circuit with probes, while the laptop shows the circuit diagram.'
                },
                {
                    url: 'images/project1/clipper_breadboard.jpeg',
                    fallback: 'images/project1/clipper_breadboard.jpeg',
                    title: 'Clipper Circuit on the Breadboard',
                    caption: 'The circuit built on a breadboard with jumper wires and two oscilloscope probes attached to measure the signal.'
                },
                {
                    url: 'images/project1/clipper_instruments.jpeg',
                    fallback: 'images/project1/clipper_instruments.jpeg',
                    title: 'Function Generator and DC Supply Settings',
                    caption: 'The function generator set to a 1 V peak-to-peak sine wave and the DC supply set to 3.0 V with a 0.10 A limit.'
                },
                {
                    url: 'images/project1/clipper_lab.jpeg',
                    fallback: 'images/project1/clipper_lab.jpeg',
                    title: 'Measuring on the Oscilloscope',
                    caption: 'The team at the bench while the oscilloscope displays the waveform from the circuit.'
                }
            ],
            objective: 'There was no pre-set problem statement. The aim was to see how a diode can shape a signal: feed a sine wave into a clipper circuit built on a breadboard, then compare the input and output waveforms on an oscilloscope.',
            sensorsExplained: [
                {
                    name: 'Function Generator',
                    badge: 'Input Signal',
                    color: '#E5A93C',
                    explanation: 'Produces the AC test signal that is fed into the clipper. Here it was set to a sine wave of 1 V peak to peak, so the effect of clipping is easy to see on the oscilloscope.'
                },
                {
                    name: 'Diode & Resistor',
                    badge: 'Clipping Element',
                    color: '#38BDF8',
                    explanation: 'A diode conducts only when the voltage across it passes its threshold, about 0.7 V for silicon. Once it conducts it holds the output at that level, so the top or bottom of the wave is cut off. The resistor limits the current through the diode.'
                },
                {
                    name: 'DC Power Supply',
                    badge: 'Bias / Clipping Level',
                    color: '#34D399',
                    explanation: 'In a biased clipper a DC voltage is added in series with the diode, so the wave is cut at the bias voltage plus the diode drop instead of at about 0.7 V. The supply here was set to 3.0 V.'
                },
                {
                    name: 'Oscilloscope',
                    badge: 'Measurement',
                    color: '#A78BFA',
                    explanation: 'Shows the waveforms live. With one probe on the input and one on the output, the original wave and the clipped wave can be compared and the clipping level read from the screen.'
                },
                {
                    name: 'Breadboard & Probes',
                    badge: 'Circuit Assembly',
                    color: '#22D3EE',
                    explanation: 'The components are plugged into a breadboard with jumper wires, so the circuit can be changed without soldering. Probes with crocodile clips connect the circuit to the oscilloscope and the instruments.'
                },
                {
                    name: 'Positive, Negative & Biased Clippers',
                    badge: 'Circuit Types',
                    color: '#FB923C',
                    explanation: 'A positive clipper cuts off the upper part of the wave and a negative clipper cuts off the lower part. A biased clipper adds a DC voltage to choose exactly where the cut happens.'
                }
            ],
            outcomes: [
                'Understood how a diode limits a signal to a chosen voltage level.',
                'Learned how a bias voltage moves the clipping level up or down.',
                'Practised using an oscilloscope, a function generator and a DC supply together.',
                'Saw uses of clippers in wave shaping and in protecting circuits from voltage spikes.'
            ],
            specifications: [
                { label: 'Circuit Type', value: 'Diode clipper on a breadboard' },
                { label: 'Input Signal', value: 'Sine wave, 1 V peak to peak' },
                { label: 'DC Supply', value: 'Set to 3.0 V, 0.10 A limit' },
                { label: 'Instruments', value: 'Oscilloscope, function generator, DC power supply' }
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
            hubLabel: 'Project 2',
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
            const totalSlots = item.total || item.subItems.length;
            const allCards = item.subItems.slice();
            for (let n = allCards.length + 1; n <= totalSlots; n++) {
                allCards.push({ number: n, ready: false, title: 'Item ' + n, desc: 'Details coming soon.' });
            }

            const cardsHtml = allCards.map(s => {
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
                        <span>${readyCount} of ${totalSlots} items completed</span>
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
            const parentItem = parentId ? itemDetailsDatabase[parentId] : null;
            const hubName = parentItem && parentItem.hubLabel ? parentItem.hubLabel : 'Project 2';
            const backToHubBtn = parentId ? `
                <button onclick="openItemDetail('${parentId}')" class="px-5 py-2.5 rounded-lg border border-[#E5A93C]/50 text-[#E5A93C] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#E5A93C]/10 transition">
                    ← Back to ${hubName}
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
