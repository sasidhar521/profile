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

    /* ---------- Exact file names for ultrasonic, soil moisture and hall ---------- */
    const card = (id) => hub.find(x => x.id === id);
    const setImg = (img, f) => { img.url = img.fallback = encodeURI(P + f); };

    const us = db['s-ultrasonic'];
    if (us) { setImg(us.images[0], 'ultrasonic.JPG.jpeg'); if (card('s-ultrasonic')) card('s-ultrasonic').image = encodeURI(P + 'ultrasonic.JPG.jpeg'); }

    const soil = db['s-soil'];
    if (soil) {
        setImg(soil.images[0], 'soilmoisture.JPG.jpeg');
        setImg(soil.images[1], 'soil moistture.JPG.jpeg');
        if (card('s-soil')) card('s-soil').image = encodeURI(P + 'soilmoisture.JPG.jpeg');
    }

    const hall = db['s-hall'];
    if (hall) {
        setImg(hall.images[0], 'magnetuc hallineear.JPG.jpeg');
        if (!hall.images.some(i => i.url.includes('hall_1'))) {
            hall.images.push(
                ph('hall_1.jpeg', 'Hall Sensor Test Setup', 'The Hall sensor module wired to the Arduino UNO R4 Minima.'),
                ph('hall_2.jpeg', 'Hall Sensor Close-Up', 'Close view of the Hall element, sensitivity knob and wiring.'),
                ph('hall_3.jpeg', 'Magnet Brought Near the Sensor', 'The module reacts when a magnet comes close.'));
        }
        const c = card('s-hall'); if (c) { c.image = encodeURI(P + 'magnetuc hallineear.JPG.jpeg'); c.tag = hall.images.length + ' Photos'; }
    }

    /* ---------- New sensors: raindrop (15) and water level (16) ---------- */
    Object.assign(db, {
        's-rain': { ...base,
            badge: 'PROJECT 01 · SENSOR 15 · RAINDROP SENSOR',
            title: 'Raindrop Sensor Module',
            tagline: 'A plate with exposed copper tracks that senses water drops, the idea behind automatic windscreen wipers.',
            images: [
                ph('rain_1.jpeg', 'Raindrop Sensor Test Setup', 'The sensing plate and its control board connected to the Arduino UNO R4 Minima.'),
                ph('rain_2.jpeg', 'Water Drops on the Sensing Plate', 'Drops on the plate change the reading and the module output.')],
            objective: 'There was no pre-set problem statement. The aim was to see how rain or water can be detected electrically, as in automatic wipers and rain alarms.',
            sensorsExplained: [
                { name: 'Sensing Plate', badge: 'Resistance Sensing', color: '#38BDF8', explanation: 'The plate is covered with thin bare copper tracks. Dry, the tracks are not connected. A water drop bridges them, so electricity can flow and the resistance drops.' },
                { name: 'Comparator Control Board', badge: 'Analog & Digital Output', color: '#E5A93C', explanation: 'The small board next to the plate gives an analog output (AO) that follows how wet the plate is, and a digital output (DO) that switches when the wetness passes a level set by the potentiometer.' },
                { name: 'Arduino Response', badge: 'Application', color: '#34D399', explanation: 'The Arduino reads the sensor and can switch an LED or buzzer when rain is detected, like a simple rain alarm.' }],
            outcomes: ['Understood how water on exposed tracks changes resistance.', 'Learned to use both the analog reading and the digital threshold output.', 'Saw uses in wipers, weather stations and smart windows.'],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Outputs', value: 'Analog (AO) and Digital (DO)' },
                { label: 'Threshold', value: 'Adjustable by potentiometer' }, { label: 'Sensing', value: 'Water drops on the plate' }]
        },
        's-level': { ...base,
            badge: 'PROJECT 01 · SENSOR 16 · WATER LEVEL SENSOR',
            title: 'Water Level Sensor Module',
            tagline: 'A board with parallel copper traces that shows how high the water reaches, used for tank and overflow monitoring.',
            images: [
                ph('level_1.jpeg', 'Water Level Sensor Test Setup', 'The sensor board wired to the Arduino UNO R4 Minima.'),
                ph('level_2.jpeg', 'Sensor Dipped in Water', 'The reading changes as more of the board goes under water.')],
            objective: 'There was no pre-set problem statement. The aim was to see how the height of water can be measured electrically, as in tank level indicators and flood alarms.',
            sensorsExplained: [
                { name: 'Parallel Copper Traces', badge: 'Conductive Sensing', color: '#E5A93C', explanation: 'The board has rows of exposed copper traces. Water connects them, and the more traces are under water, the lower the resistance between them.' },
                { name: 'Analog Output', badge: 'Level Reading', color: '#38BDF8', explanation: 'The signal pin gives a voltage that rises as the water level rises. The Arduino reads it with its analog-to-digital converter and turns it into a level.' },
                { name: 'Level Indication', badge: 'Application', color: '#34D399', explanation: 'The Arduino compares the reading with set limits to show low, medium or high, or to switch a buzzer or pump.' }],
            outcomes: ['Understood how water level can be turned into a voltage.', 'Learned to read an analog sensor and map the value to a level.', 'Learned to keep the connector dry, because the exposed traces corrode over time.'],
            specifications: [
                { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Output', value: 'Analog voltage' },
                { label: 'Sensing', value: 'Water height across the traces' }, { label: 'Pins', value: 'VCC, GND, Signal' }]
        }
    });
    [
        { id: 's-rain', number: 15, ready: true, title: 'Raindrop Sensor', desc: 'Detects water drops on a plate of exposed copper tracks.', image: encodeURI(P + 'rain_1.jpeg'), tag: '2 Photos' },
        { id: 's-level', number: 16, ready: true, title: 'Water Level Sensor', desc: 'Shows how high the water reaches using copper traces.', image: encodeURI(P + 'level_1.jpeg'), tag: '2 Photos' }
    ].forEach(c => { if (!hub.some(s => s.id === c.id)) hub.push(c); });
    /* ---------- Microphone sensor (17) ---------- */
    db['s-mic'] = { ...base,
        badge: 'PROJECT 01 · SENSOR 17 · MICROPHONE SENSOR',
        title: 'Microphone Sound Sensor Module',
        tagline: 'A small microphone board that senses how loud the sound around it is, used for clap switches and noise alarms.',
        images: [
            ph('micro_1.jpeg', 'Microphone Sensor Test Setup', 'The microphone module wired to the Arduino UNO R4 Minima.'),
            ph('micro_2.jpeg', 'Microphone Module Close-Up', 'The microphone, sensitivity knob and output pins on the board.'),
            ph('micro_3.jpeg', 'Sound Triggers the Output', 'A loud sound near the module changes its output and the Arduino reacts.')],
        objective: 'There was no pre-set problem statement. The aim was to see how sound can be turned into an electrical signal, as used in clap switches, noise alarms and voice-activated devices.',
        sensorsExplained: [
            { name: 'Microphone Element', badge: 'Sound to Signal', color: '#E5A93C', explanation: 'The small round microphone picks up air vibrations from sound and turns them into a tiny changing voltage. A louder sound gives a bigger change.' },
            { name: 'Amplifier & Comparator', badge: 'Signal Conditioning', color: '#38BDF8', explanation: 'The chip on the board boosts the weak microphone signal and compares it with a level set by the blue potentiometer. Turning the knob changes how loud a sound must be to count.' },
            { name: 'Analog & Digital Outputs', badge: 'AO and DO Pins', color: '#34D399', explanation: 'The analog pin (AO) follows the sound level, and the digital pin (DO) switches when the sound passes the set level. The Arduino reads them to switch an LED or buzzer.' }],
        outcomes: ['Understood how a microphone turns sound into an electrical signal.', 'Learned to tune the sound threshold with the potentiometer.', 'Saw uses in clap switches, noise monitors and alarms. The module measures loudness, not recorded audio.'],
        specifications: [
            { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Outputs', value: 'Analog (AO) and Digital (DO)' },
            { label: 'Threshold', value: 'Adjustable by potentiometer' }, { label: 'Sensing', value: 'Sound level (loudness)' }]
    };
    if (!hub.some(s => s.id === 's-mic')) hub.push({ id: 's-mic', number: 17, ready: true, title: 'Microphone Sensor', desc: 'Senses how loud the sound around it is.', image: encodeURI(P + 'micro_1.jpeg'), tag: '3 Photos' });
    /* ---------- LM393 photosensitive (18) and pressure sensor (19) ---------- */
    db['s-light'] = { ...base,
        badge: 'PROJECT 01 · SENSOR 18 · LM393 PHOTOSENSITIVE SENSOR',
        title: 'LM393 Photosensitive (Light) Sensor Module',
        tagline: 'A light-dependent resistor with an LM393 comparator that tells the Arduino whether it is bright or dark.',
        images: [
            { url: encodeURI(P + 'lm393_1.jpeg'), fallback: encodeURI(P + 'lm393_.jpeg'), title: 'Light Sensor Test Setup', caption: 'The LM393 photosensitive module wired to the Arduino UNO R4 Minima.' },
            ph('lm393_2.jpeg', 'Light Sensor Close-Up', 'The light-dependent resistor, sensitivity knob and LM393 chip on the board.'),
            ph('lm393_3.jpeg', 'Light Level Changes the Output', 'Covering or lighting the sensor changes its output and the Arduino reacts.')],
        objective: 'There was no pre-set problem statement. The aim was to see how a circuit can tell light from dark, the idea used in automatic street lights and brightness control.',
        sensorsExplained: [
            { name: 'Light-Dependent Resistor (LDR)', badge: 'Light Sensing', color: '#E5A93C', explanation: 'The small wavy-patterned disc is a resistor whose value drops when more light falls on it. In the dark its resistance is very high, and in bright light it falls a lot.' },
            { name: 'LM393 Comparator', badge: 'Threshold Decision', color: '#38BDF8', explanation: 'The LM393 chip compares the voltage from the light sensor with a level set by the blue potentiometer. When the light passes the set level, its output switches between HIGH and LOW.' },
            { name: 'Digital Output & Indicator LED', badge: 'Logic Signal', color: '#34D399', explanation: 'The output pin gives a clean digital signal that the Arduino reads, and a small LED on the board shows the same state. The knob decides how bright it must be to switch.' }],
        outcomes: ['Understood how light changes the resistance of an LDR.', 'Learned how a comparator turns a changing voltage into a clean on/off signal.', 'Saw uses in automatic lights, solar trackers and brightness control.'],
        specifications: [
            { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Output', value: 'Digital (HIGH / LOW)' },
            { label: 'Threshold', value: 'Adjustable by potentiometer' }, { label: 'Sensing', value: 'Ambient light level' }]
    };
    db['s-pressure'] = { ...base,
        badge: 'PROJECT 01 · SENSOR 19 · PRESSURE SENSOR',
        title: 'Pressure Sensor',
        tagline: 'A sensor whose electrical value changes with the pressure on it, so the Arduino can tell how hard it is pressed.',
        images: [
            ph('pressure_1.jpeg', 'Pressure Sensor Test Setup', 'The pressure sensor wired to the Arduino UNO R4 Minima.'),
            ph('pressure_2.jpeg', 'Pressure Sensor Close-Up', 'Close view of the sensor pad and its connecting pins.'),
            ph('pressure_3.jpeg', 'Pressing the Sensor', 'Pressing harder changes the reading on the Arduino.')],
        objective: 'There was no pre-set problem statement. The aim was to see how pressure can be turned into an electrical signal, as used in touch-sensitive buttons, weighing devices and robot grippers.',
        sensorsExplained: [
            { name: 'Pressure-Sensitive Pad', badge: 'Force Sensing', color: '#E5A93C', explanation: 'The thin pad changes its electrical resistance when it is pressed. The harder the press, the lower the resistance becomes.' },
            { name: 'Voltage Divider', badge: 'Signal Conversion', color: '#38BDF8', explanation: 'The sensor is joined with a fixed resistor, so the changing resistance becomes a changing voltage that the Arduino can measure on an analog pin.' },
            { name: 'Analog Reading', badge: 'ADC Conversion', color: '#34D399', explanation: 'The Arduino converts the voltage into a number. A bigger number means more pressure, and the code can switch an LED or buzzer above a chosen value.' }],
        outcomes: ['Understood how pressure changes an electrical value.', 'Learned to read a changing analog signal with Arduino.', 'Saw uses in touch pads, weighing devices and robot grippers.'],
        specifications: [
            { label: 'Operating Voltage', value: '3.3V to 5V DC' }, { label: 'Output', value: 'Analog voltage' },
            { label: 'Sensing', value: 'Force / pressure on the pad' }, { label: 'Use', value: 'Relative pressure, not exact weight' }]
    };
    [
        { id: 's-light', number: 18, ready: true, title: 'LM393 Light Sensor', desc: 'Tells light from dark using an LDR and a comparator.', image: encodeURI(P + 'lm393_2.jpeg'), tag: '3 Photos' },
        { id: 's-pressure', number: 19, ready: true, title: 'Pressure Sensor', desc: 'Senses how hard it is pressed.', image: encodeURI(P + 'pressure_1.jpeg'), tag: '3 Photos' }
    ].forEach(c => { if (!hub.some(s => s.id === c.id)) hub.push(c); });});
