const $canvas = document.getElementById('bubbly-canvas');
const ctx = $canvas.getContext('2d');

$canvas.width = window.innerWidth;
$canvas.height = window.innerHeight;

// ------------------
// STATE
// ------------------
let position = { x: $canvas.width / 2, y: $canvas.height / 2 };
let angle = Math.random() * Math.PI * 2; // direction of walker
const speed = 3;

let drawnBubbles = [];
let time = 0;

// ------------------
// BUBBLE CREATION
// ------------------
const createBubble = (x, y, vx, vy) => {
    const radius = 80 + Math.random() * 40;

    // Direction of walker
    let angle = Math.atan2(vy, vx);

    // Small jitter
    angle += (Math.random() - 0.5) * 0.4;

    // OUTWARD direction (from center)
    const centerX = $canvas.width / 2;
    const centerY = $canvas.height / 2;
    const outwardAngle = Math.atan2(y - centerY, x - centerX);

    // Blend both directions
    const finalAngle = angle * 0.7 + outwardAngle * 0.3;

    const speed = 2 + Math.random() * 2;

    return {
        x,
        y,
        vx: Math.cos(finalAngle),
        vy: Math.sin(finalAngle),
        speed,
        radiusH: radius,
        radiusW: radius * 0.75,
        growth: 0.3,
        color: noiseColor(),
    };
};

// ------------------
// COLOR
// ------------------
const noiseColor = () => {
    const r = Math.floor((Math.sin(time * 0.02) + 1) * 127.5);
    const g = Math.floor((Math.cos(time * 0.015 + 1) + 1) * 127.5);
    const b = Math.floor((Math.sin(time * 0.01 + 2) + 1) * 127.5);

    const pastelMix = 0.7;
    const pr = Math.floor(r * (1 - pastelMix) + 255 * pastelMix);
    const pg = Math.floor(g * (1 - pastelMix) + 255 * pastelMix);
    const pb = Math.floor(b * (1 - pastelMix) + 255 * pastelMix);

    return `rgba(${pr}, ${pg}, ${pb}, 0.9)`;
};

// ------------------
// WALKER (REAL WANDER)
// ------------------
const walker = () => {
    // Slowly change direction (key to natural motion)
    angle += (Math.random() - 0.5) * 0.2;

    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    position.x += vx;
    position.y += vy;

    // Wrap around screen (no bouncing, no sticking)
    if (position.x < 0) position.x = $canvas.width;
    if (position.x > $canvas.width) position.x = 0;
    if (position.y < 0) position.y = $canvas.height;
    if (position.y > $canvas.height) position.y = 0;

    // Spawn multiple bubbles → removes gaps
    for (let i = 0; i < 2; i++) {
        drawnBubbles.push(createBubble(position.x, position.y, vx, vy));
    }
};

// ------------------
// DRAW
// ------------------
const drawBubbles = () => {
    drawnBubbles.forEach(b => {
        b.x += b.vx * b.speed;
        b.y += b.vy * b.speed;
        b.radiusH += b.growth;
        b.radiusW += b.growth * 0.75;

        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.radiusH, b.radiusW, 0, 0, 2 * Math.PI);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.closePath();
    });

    // Cleanup
    drawnBubbles = drawnBubbles.filter(b =>
        b.x + b.radiusH > 0 &&
        b.x - b.radiusH < $canvas.width &&
        b.y + b.radiusW > 0 &&
        b.y - b.radiusW < $canvas.height
    );
};

// ------------------
// LOOP
// ------------------
const init = () => {
    time += 1;
    walker();
    drawBubbles();
    requestAnimationFrame(init);
};

init();