/* extra.js: adds sensors 12-14, a 5th clipper photo, and fixes image names. Load AFTER script.js */

/* 1) Auto-fix image names (".JPG" vs "_JPG", spaces) */
document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const tried = (img.dataset.tried || '').split('|').filter(Boolean);
    const raw = decodeURIComponent(img.getAttribute('src') || '');
    const base = raw.split('/').pop();
    const dir = raw.slice(0, raw.length - base.length);
    const a = base.replace(/_JPG\.jpeg$/i, '.JPG.jpeg');
    const next = [a, a.replace(/_/g, ' '), base.replace(/_/g, ' ')]
        .map(v => dir + v).find(v => v !== raw && !tried.includes(v));
    if (next) {
        e.stopImmediatePropagation();
        img.dataset.tried = [...tried, raw, next].join('|');
        img.src = encodeURI(next);
    }
}, true);

/* 2) New cards and photos */
document.addEventListener('DOMContentLoaded', () => {
    const db = window.itemDetailsDatabase;
    if (!db || !db.sensors) { console.warn('extra.js: add "window.itemDetailsDatabase =" in script.js'); return; }

    const P = 'images/project1/';
    const ph = (f, title, caption) => { const u = encodeURI(P + f); return { url: u, fallback: u, title, caption }; };
    const base = { institution: 'Alliance University · Batch 2030', status: 'Tested & Verified' };

    Object.assign(db, {
        's-pir': { ...base,
            badge: 'PROJECT 01 · SENSOR 12 · PIR MOTION SENSOR',
            title: 'PIR Motion Sensor (HC-SR501)',
            tagline: 'A sensor that notices movement by detecting changes in the infrared heat given off by people and animals.',
            images: [
                ph('Infrared_sr501_1.jpeg', 'PIR Sensor Test Setup', 'The HC-SR501 module connected to the Arduino UNO R4 Minima for testing.'),
                ph('Infrared_sr501_2.jpeg', 'PIR Sensor Wiring', 'Power, ground and output wires between the module and the Arduino.')],
            objective: 'There was no pre-set problem statement. The aim was to see how a device can tell that someone has moved nearby, the idea used in automatic lights and security alarms.',
            sensorsExplained: [
                { name: 'PIR Element & Lens', badge: 'Infrared Detection', color: '#E5A93C', explanation: 'The white dome is a lens that focuses infrared heat onto a pyroelectric element. When a warm body moves across its field of view, the heat pattern changes and the element produces a small signal.' },
                { name: 'Sensitivity & Delay Knobs', badge: 'Adjustment', color: '#38BDF8', explanation: 'One potentiometer sets how far the sensor reacts, and the other sets how long the output stays HIGH after motion is detected.' },
                { name: 'Digital Output', badge: 'Logic Signal', color: '#34D399', explanation: 'The output pin goes HIGH when motion is detected. The Arduino reads it and can switch an LED, a buzzer or a relay.' }],
            outcomes: ['Understood how changes in infrared heat are used to detect motion.', 'Learned to tune sensitivity and delay time on the module.', 'Saw uses in automatic lighting, door openers and alarms.'],
            specifications: [
                { label: 'Operating Voltage', value: '5V to 20V DC' }, { label: 'Output', value: 'Digital (HIGH on motion)' },
                { label: 'Detection Range', value: 'Up to about 7 m, adjustable' }, { label: 'Warm-up Time', value: 'About 30 to 60 seconds after power-on' }]
        },
        's-tilt': { ...base,
            badge: 'PROJECT 01 · SENSOR 13 · ANGLE / TILT SENSOR',
            title: 'Angle / Tilt Sensor',
            tagline: 'A sensor that reports when it is tilted away from level, used in alarms, games and balancing robots.',
            images: [
                ph('angle tilt.JPG.jpeg', 'Tilt Sensor Test Setup', 'The tilt sensor connected to the Arduino UNO R4 Minima.'),
                ph('angle tilt (2).JPG.jpeg', 'Sensor Tilted', 'Tilting the sensor changes its output and the Arduino reacts.')],
            objective: 'There was no pre-set problem statement. The aim was to see how a device can tell which way it is leaning, the idea behind screen rotation and fall detection.',
            sensorsExplained: [
                { name: 'Tilt Element', badge: 'Orientation Sensing', color: '#E5A93C', explanation: 'Inside is a small mechanism whose contact opens or closes depending on the angle of the sensor. This is the part that physically feels the tilt.' },
                { name: 'Signal Output', badge: 'Logic Signal', color: '#38BDF8', explanation: 'The output pin changes between HIGH and LOW when the sensor passes its tilt angle, and the Arduino reads that change.' },
                { name: 'Arduino Response', badge: 'Application', color: '#34D399', explanation: 'The Arduino switches an LED or buzzer when a tilt is detected, as in a simple anti-theft or fall alarm.' }],
            outcomes: ['Understood how a tilt can be turned into an electrical signal.', 'Learned to read a digital tilt output with Arduino.', 'Saw uses in alarms, toys and robots.'],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Output', value: 'Digital (HIGH / LOW)' },
                { label: 'Sensing', value: 'Tilt angle past a set limit' }, { label: 'Pins', value: 'VCC, GND, Signal' }]
        },
        's-ir': { ...base,
            badge: 'PROJECT 01 · SENSOR 14 · INFRARED SENSOR',
            title: 'Infrared Sensor Module',
            tagline: 'An infrared emitter and receiver pair that detects obstacles from the light they reflect back.',
            images: [
                ph('ir_1.jpeg', 'IR Sensor Test Setup', 'The IR module wired to the Arduino UNO R4 Minima.'),
                ph('ir2.JPG.jpeg', 'IR Sensor Detecting an Object', 'The module reacts when an object comes close to it.')],
            objective: 'There was no pre-set problem statement. The aim was to see how invisible infrared light can be used to sense nearby objects, the idea used in obstacle-avoiding robots.',
            sensorsExplained: [
                { name: 'IR Emitter & Receiver', badge: 'Optical Reflection', color: '#E5A93C', explanation: 'An infrared LED sends out light and a photodiode measures how much bounces back from an object in front of it.' },
                { name: 'Comparator & Sensitivity Knob', badge: 'Threshold Setting', color: '#38BDF8', explanation: 'A comparator decides when the reflection is strong enough to count, and the blue potentiometer changes the detection distance.' },
                { name: 'Digital Output', badge: 'Logic Signal', color: '#34D399', explanation: 'The output pin changes state when an obstacle is detected, and a small LED on the board shows the same state.' }],
            outcomes: ['Understood how reflected infrared light detects objects.', 'Learned to tune the detection distance with the potentiometer.', 'Saw uses in obstacle-avoiding robots and automatic taps.'],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Output', value: 'Digital (HIGH / LOW)' },
                { label: 'Detection Range', value: 'Short range, adjustable' }, { label: 'Pins', value: 'VCC, GND, Output' }]
        }
    });

    /* Hub cards 12-14 (skipped if already there) */
    const hub = db.sensors.subItems;
    const cards = [
        { id: 's-pir', number: 12, ready: true, title: 'PIR Motion Sensor', desc: 'Detects the movement of warm bodies using infrared radiation.', image: encodeURI(P + 'Infrared_sr501_1.jpeg'), tag: '2 Photos' },
        { id: 's-tilt', number: 13, ready: true, title: 'Angle / Tilt Sensor', desc: 'Detects when the board is tilted past a set angle.', image: encodeURI(P + 'angle tilt.JPG.jpeg'), tag: '2 Photos' },
        { id: 's-ir', number: 14, ready: true, title: 'Infrared Sensor Module', desc: 'Detects obstacles from reflected infrared light.', image: encodeURI(P + 'ir_1.jpeg'), tag: '2 Photos' }
    ];
    cards.forEach(c => { if (!hub.some(s => s.id === c.id)) hub.push(c); });

    /* 5th clipper photo */
    const clip = db['s-clipper'];
    if (clip && !clip.images.some(i => i.url.includes('clipper_2'))) {
        clip.images.push(ph('clipper_2.jpeg', 'Clipper Circuit Output', 'Another view of the clipper circuit during testing.'));
        const c = hub.find(s => s.id === 's-clipper'); if (c) c.tag = '5 Photos';
    }
});
