const $canvas = document.getElementById('bubbly-canvas');
const ctx = $canvas.getContext('2d');
const $bubbleSize = document.getElementById('bubble-size');
const $bubbleAlpha = document.getElementById('bubble-alpha');
const $bubbleStrokeEnabled = document.getElementById('bubble-stroke-enabled');
const $bubbleStrokeSize = document.getElementById('bubble-stroke-size');
const $bubbleStrokeAlpha = document.getElementById('bubble-stroke-alpha');
const $bubbleStrokeColor = document.getElementById('bubble-stroke-color');
const $bubblePulseSpeed = document.getElementById('bubble-pulse-speed');
const $bubblePulseAmount = document.getElementById('bubble-pulse-amount');
const $bubbleSpawnRate = document.getElementById('bubble-spawn-rate');
const $bubbleLifetime = document.getElementById('bubble-lifetime');
const $bubbleDriftAmount = document.getElementById('bubble-drift-amount');
const $bubbleDriftSpeed = document.getElementById('bubble-drift-speed');
const $bubbleRoundness = document.getElementById('bubble-roundness');
const $bubbleGlow = document.getElementById('bubble-glow');
const $bubbleSpin = document.getElementById('bubble-spin');
const $bubblePaletteMode = document.getElementById('bubble-palette-mode');
const $bubblePaletteSelect = document.getElementById('bubble-palette-select');
const $bubbleColorSpeed = document.getElementById('bubble-color-speed');

$canvas.width = window.innerWidth;
$canvas.height = window.innerHeight;

let position = { x: $canvas.width / 2, y: $canvas.height / 2 };
let target = { x: Math.random() * $canvas.width, y: Math.random() * $canvas.height };
let velocity = { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 }; // initial random velocity
const wanderStrength = 0.15;
const speed = 4;
let drawnBubbles = [];
let time = 0;
let bubbleSizeScale = Number($bubbleSize?.value ?? 1);
let bubbleAlpha = Number($bubbleAlpha?.value ?? 0.9);
let bubbleStrokeEnabled = Boolean($bubbleStrokeEnabled?.checked ?? false);
let bubbleStrokeSize = Number($bubbleStrokeSize?.value ?? 1);
let bubbleStrokeAlpha = Number($bubbleStrokeAlpha?.value ?? 1);
let bubbleStrokeColor = $bubbleStrokeColor?.value ?? 'black';
let bubbleDriftAmount = Number($bubbleDriftAmount?.value ?? 0.5);
let bubbleDriftSpeed = Number($bubbleDriftSpeed?.value ?? 0.01);
let bubbleRoundness = Number($bubbleRoundness?.value ?? 1);
let bubbleGlow = Number($bubbleGlow?.value ?? 0);
let bubbleSpin = Number($bubbleSpin?.value ?? 0);
let bubblePulseSpeed = Number($bubblePulseSpeed?.value ?? 1);
let bubblePulseAmount = Number($bubblePulseAmount?.value ?? 1);
let bubbleSpawnRate = Number($bubbleSpawnRate?.value ?? 30);
let bubbleLifetime = Number($bubbleLifetime?.value ?? 6); // seconds
let spawnAccumulator = 0;
let bubblePaletteMode = $bubblePaletteMode?.value ?? 'noise';
let bubblePalette = $bubblePaletteSelect?.value ?? 'default';
let bubbleColorSpeed = Number($bubbleColorSpeed?.value ?? 1);

const updateBubbleSizeScale = (value) => {
    bubbleSizeScale = Number(value);
};

const updateBubbleAlpha = (value) => {
    bubbleAlpha = Number(value);
};

const updateBubbleStrokeEnabled = (value) => {
    bubbleStrokeEnabled = Boolean(value);
};

const updateBubbleStrokeSize = (value) => {
    bubbleStrokeSize = Number(value);
};

const updateBubbleStrokeAlpha = (value) => {
    bubbleStrokeAlpha = Number(value);
};

const updateBubbleStrokeColor = (value) => {
    bubbleStrokeColor = value;
};

const updateBubblePulseSpeed = (value) => { bubblePulseSpeed = Number(value); };
const updateBubblePulseAmount = (value) => { bubblePulseAmount = Number(value); };
const updateBubbleSpawnRate = (value) => { bubbleSpawnRate = Number(value); };
const updateBubbleLifetime = (value) => { bubbleLifetime = Number(value); };

const updateBubbleDriftAmount = (value) => {
    bubbleDriftAmount = Number(value);
};

const updateBubbleDriftSpeed = (value) => {
    bubbleDriftSpeed = Number(value);
};

// density removed per user request

const updateBubbleRoundness = (value) => {
    bubbleRoundness = Number(value);
};

const updateBubbleGlow = (value) => {
    bubbleGlow = Number(value);
};

const updateBubbleSpin = (value) => { bubbleSpin = Number(value); };

const updateBubblePaletteMode = (value) => { bubblePaletteMode = value; };
const updateBubblePalette = (value) => { bubblePalette = value; setPalette(value); };
const updateBubbleColorSpeed = (value) => { bubbleColorSpeed = Number(value); };

if ($bubbleSize) {
    $bubbleSize.addEventListener('input', (event) => {
        updateBubbleSizeScale(event.target.value);
    });
}

if ($bubbleAlpha) {
    $bubbleAlpha.addEventListener('input', (event) => {
        updateBubbleAlpha(event.target.value);
    });
}

if ($bubbleStrokeEnabled) {
    $bubbleStrokeEnabled.addEventListener('change', (event) => {
        updateBubbleStrokeEnabled(event.target.checked);
    });
}

if ($bubbleStrokeSize) {
    $bubbleStrokeSize.addEventListener('input', (event) => {
        updateBubbleStrokeSize(event.target.value);
    });
}

if ($bubbleStrokeAlpha) {
    $bubbleStrokeAlpha.addEventListener('input', (event) => {
        updateBubbleStrokeAlpha(event.target.value);
    });
}

if ($bubbleStrokeColor) {
    $bubbleStrokeColor.addEventListener('change', (event) => {
        updateBubbleStrokeColor(event.target.value);
    });
}

if ($bubbleDriftAmount) {
    $bubbleDriftAmount.addEventListener('input', (event) => {
        updateBubbleDriftAmount(event.target.value);
    });
}

if ($bubbleDriftSpeed) {
    $bubbleDriftSpeed.addEventListener('input', (event) => {
        updateBubbleDriftSpeed(event.target.value);
    });
}

// density control removed

if ($bubbleRoundness) {
    $bubbleRoundness.addEventListener('input', (event) => {
        updateBubbleRoundness(event.target.value);
    });
}

if ($bubbleGlow) {
    $bubbleGlow.addEventListener('input', (event) => {
        updateBubbleGlow(event.target.value);
    });
}
if ($bubbleSpin) $bubbleSpin.addEventListener('input', e => updateBubbleSpin(e.target.value));

if ($bubblePulseSpeed) $bubblePulseSpeed.addEventListener('input', e => updateBubblePulseSpeed(e.target.value));
if ($bubblePulseAmount) $bubblePulseAmount.addEventListener('input', e => updateBubblePulseAmount(e.target.value));
if ($bubbleSpawnRate) $bubbleSpawnRate.addEventListener('input', e => updateBubbleSpawnRate(e.target.value));
if ($bubbleLifetime) $bubbleLifetime.addEventListener('input', e => updateBubbleLifetime(e.target.value));
if ($bubblePaletteMode) $bubblePaletteMode.addEventListener('change', e => updateBubblePaletteMode(e.target.value));
if ($bubblePaletteSelect) $bubblePaletteSelect.addEventListener('change', e => updateBubblePalette(e.target.value));
if ($bubbleColorSpeed) $bubbleColorSpeed.addEventListener('input', e => updateBubbleColorSpeed(e.target.value));

// Track mouse position
let mousePos = { x: $canvas.width / 2, y: $canvas.height / 2 };

// Automatic "mouse" controller (target chasing + steering)
let autoMouseTarget = {
    x: Math.random() * $canvas.width,
    y: Math.random() * $canvas.height,
};
let autoMouseVelocity = {
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
};
const autoMouseMaxSpeed = 5.6;
const autoMouseMaxForce = 0.08;
const autoMouseReachDistance = 85;
const autoMousePadding = 60;

const pickAutoMouseTarget = () => {
    autoMouseTarget.x = autoMousePadding + Math.random() * ($canvas.width - autoMousePadding * 2);
    autoMouseTarget.y = autoMousePadding + Math.random() * ($canvas.height - autoMousePadding * 2);
}

const updateAutoMouse = () => {
    const dx = autoMouseTarget.x - mousePos.x;
    const dy = autoMouseTarget.y - mousePos.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < autoMouseReachDistance) {
        pickAutoMouseTarget();
    }

    const safeDist = Math.max(0.001, dist);
    const dirX = dx / safeDist;
    const dirY = dy / safeDist;

    const desiredSpeed = autoMouseMaxSpeed * Math.min(1, Math.max(0.45, safeDist / 230));
    const desiredVx = dirX * desiredSpeed;
    const desiredVy = dirY * desiredSpeed;

    let steerX = desiredVx - autoMouseVelocity.x;
    let steerY = desiredVy - autoMouseVelocity.y;
    const steerMag = Math.sqrt(steerX * steerX + steerY * steerY);
    if (steerMag > autoMouseMaxForce) {
        steerX = (steerX / steerMag) * autoMouseMaxForce;
        steerY = (steerY / steerMag) * autoMouseMaxForce;
    }

    autoMouseVelocity.x += steerX;
    autoMouseVelocity.y += steerY;

    const velMag = Math.sqrt(autoMouseVelocity.x * autoMouseVelocity.x + autoMouseVelocity.y * autoMouseVelocity.y);
    if (velMag > autoMouseMaxSpeed) {
        autoMouseVelocity.x = (autoMouseVelocity.x / velMag) * autoMouseMaxSpeed;
        autoMouseVelocity.y = (autoMouseVelocity.y / velMag) * autoMouseMaxSpeed;
    }

    mousePos.x += autoMouseVelocity.x;
    mousePos.y += autoMouseVelocity.y;

    if (mousePos.x < autoMousePadding) {
        mousePos.x = autoMousePadding;
        autoMouseVelocity.x *= 0.85;
        pickAutoMouseTarget();
    }
    if (mousePos.x > $canvas.width - autoMousePadding) {
        mousePos.x = $canvas.width - autoMousePadding;
        autoMouseVelocity.x *= 0.85;
        pickAutoMouseTarget();
    }
    if (mousePos.y < autoMousePadding) {
        mousePos.y = autoMousePadding;
        autoMouseVelocity.y *= 0.85;
        pickAutoMouseTarget();
    }
    if (mousePos.y > $canvas.height - autoMousePadding) {
        mousePos.y = $canvas.height - autoMousePadding;
        autoMouseVelocity.y *= 0.85;
        pickAutoMouseTarget();
    }
}

const createBubble = (x, y, vx, vy) => {
    const baseRadius = 70;
    const sizeAmp = 30;


    // Calculate direction from mouse to canvas center (away from mouse)
    const centerX = $canvas.width / 2;
    const centerY = $canvas.height / 2;
    const toMouseX = mousePos.x - centerX;
    const toMouseY = mousePos.y - centerY;
    const toMouseDist = Math.sqrt(toMouseX * toMouseX + toMouseY * toMouseY);

    // Direction away from mouse (opposite)
    let dirX = 0, dirY = 0;
    if (toMouseDist > 0.001) {
        dirX = -toMouseX / toMouseDist;  // Opposite direction
        dirY = -toMouseY / toMouseDist;
    } else {
        dirX = 1;
        dirY = 0;
    }

    // Add small angular variation (cone spread)
    const spreadAngle = (Math.random() - 0.2) * 0.4;
    const cosSpread = Math.cos(spreadAngle);
    const sinSpread = Math.sin(spreadAngle);
    const finalDirX = dirX * cosSpread - dirY * sinSpread;
    const finalDirY = dirX * sinSpread + dirY * cosSpread;

    const speed = 10 + Math.random() * 1;

    const col = (bubblePaletteMode === 'palette') ? randomColor() : noiseColor();

    return {
        x,
        y,
        vx: finalDirX,
        vy: finalDirY,
        speed: speed,
        baseRadius,
        sizeAmp,
        driftPhaseX: Math.random() * Math.PI * 2,
        driftPhaseY: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        spinBase: (Math.random() - 0.5) * 0.02,
        radiusNoiseFreq: 0.004,
        radiusNoiseAmp: 3,
        radiusNoisePhase: Math.random() * Math.PI * 1,
        growth: 0.18 + Math.random() * 0.24,
        age: 0,
        radiusH: baseRadius,
        radiusW: baseRadius,
        color: col,
    }
};

// RANDOM COLORS
// -------------------------------------------------------
let color = [
    '#66f746',
    '#d72626',
    '#2d3bd7',
    '#111111',
];

const hexToRgb = (hex) => {
    const cleaned = hex.replace('#', '');
    return {
        r: parseInt(cleaned.slice(0, 2), 16),
        g: parseInt(cleaned.slice(2, 4), 16),
        b: parseInt(cleaned.slice(4, 6), 16),
    };
};

const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => t * t * (3 - 2 * t);

let fromColorIndex = Math.floor(Math.random() * color.length);
let toColorIndex = (fromColorIndex + 1 + Math.floor(Math.random() * (color.length - 1))) % color.length;
let colorMix = 0;
const colorTransitionSpeed = 0.008;

const updateColorTransition = () => {
    colorMix += colorTransitionSpeed * bubbleColorSpeed;

    if (colorMix >= 1) {
        fromColorIndex = toColorIndex;
        do {
            toColorIndex = Math.floor(Math.random() * color.length);
        } while (toColorIndex === fromColorIndex);
        colorMix = 0;
    }
};

const getSmoothPaletteColor = () => {
    const from = hexToRgb(color[fromColorIndex]);
    const to = hexToRgb(color[toColorIndex]);
    const t = easeInOut(colorMix);

    const r = Math.round(lerp(from.r, to.r, t));
    const g = Math.round(lerp(from.g, to.g, t));
    const b = Math.round(lerp(from.b, to.b, t));

    return { r, g, b };
};

const randomColor = () => {
    return getSmoothPaletteColor();
}

const setPalette = (name) => {
    if (name === 'pastel') {
        color = ['#ffd1dc', '#c1f0ff', '#e2ffd8', '#fff4c2'];
    } else if (name === 'warm') {
        color = ['#ff6b6b', '#ff8e72', '#ffb86b', '#ffd56b'];
    } else if (name === 'cool') {
        color = ['#6b9bff', '#6be0ff', '#8affc1', '#c7b6ff'];
    } else if (name === 'mono') {
        color = ['#222222', '#444444', '#666666', '#888888'];
    } else {
        color = ['#66f746', '#d72626', '#2d3bd7', '#111111'];
    }
    fromColorIndex = Math.floor(Math.random() * color.length);
    toColorIndex = (fromColorIndex + 1 + Math.floor(Math.random() * (color.length - 1))) % color.length;
    colorMix = 0;
};
// initialize palette from current selection
setPalette(bubblePalette);
// -------------------------------------------------------


//NOISE COLORS
// -------------------------------------------------------
// const noiseColor = () => {
//     const hue = (time * 1.2) % 360;
//     return `hsla(${hue}, 70%, 30%, 0.9)`;
// }

const noiseColor = () => {
    // const r = (Math.random() * 256);
    // const g = (Math.random() * 256);
    // const b = (Math.random() * 256);
    // return `rgba(${r}, ${g}, ${b}, 0.5)`;

    const r = Math.floor((Math.sin(time * 0.02 * bubbleColorSpeed) + 1) * 127.5);
    const g = Math.floor((Math.cos(time * 0.015 * bubbleColorSpeed + 1) + 1) * 127.5);
    const b = Math.floor((Math.sin(time * 0.01 * bubbleColorSpeed + 2) + 1) * 127.5);

    const pastelMix = 0.1;
    const pr = Math.floor(r * (1 - pastelMix) + 255 * pastelMix);
    const pg = Math.floor(g * (1 - pastelMix) + 255 * pastelMix);
    const pb = Math.floor(b * (1 - pastelMix) + 255 * pastelMix);

    return { r: pr, g: pg, b: pb };
}
// -------------------------------------------------------

const rgbaColor = (rgb, alpha) => `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;

const getStrokeColor = (bubble) => {
    if (bubbleStrokeColor === 'bubble') {
        return rgbaColor(bubble.color, bubbleStrokeAlpha);
    }

    if (bubbleStrokeColor === 'white') {
        return `rgba(255, 255, 255, ${bubbleStrokeAlpha})`;
    }

    return `rgba(0, 0, 0, ${bubbleStrokeAlpha})`;
};

// const mapRange = (value, inMin, inMax, outMin, outMax) => {
//     return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
// }

// const mappedColor = () => {
//     const colorX = mapRange(position.x, 0, $canvas.width, 0, 255);
//     const colorY = mapRange(position.y, 0, $canvas.height, 0, 255);
//     return `rgba(${colorX}, ${colorY}, 100, 1)`;
// }

// const brush = (xPos, yPos) => {
//     ctx.beginPath();
//     ctx.arc(xPos, yPos, 20, 0, 2 * Math.PI);
//     ctx.fillStyle = mappedColor();
//     ctx.fill();
//     ctx.lineWidth = 2;
//     ctx.strokeStyle = 'white';
//     ctx.stroke();
//     ctx.closePath();
// }

//MOVEMENT
// -------------------------------------------------------
const noiseMovement = () => {
    const dx = target.x - position.x;
    const dy = target.y - position.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    let unitX = 0, unitY = 0;
    if (dist > speed) {
        unitX = dx / dist;
        unitY = dy / dist;
        position.x += unitX * speed;
        position.y += unitY * speed;
    } else {
        target.x = Math.random() * $canvas.width;
        target.y = Math.random() * $canvas.height;
        const newDx = target.x - position.x;
        const newDy = target.y - position.y;
        const newDist = Math.sqrt(newDx * newDx + newDy * newDy);
        if (newDist > 0.001) {
            unitX = newDx / newDist;
            unitY = newDy / newDist;
        }
    }
    drawnBubbles.push(createBubble(position.x, position.y, unitX, unitY));
}

const randomWalker = () => {
    // spawn bubbles based on spawn rate (per second)
    spawnAccumulator += bubbleSpawnRate / 60;
    const spawnCount = Math.floor(spawnAccumulator);
    spawnAccumulator -= spawnCount;

    for (let i = 0; i < spawnCount; i += 1) {
        drawnBubbles.push(createBubble(mousePos.x, mousePos.y, 0, 0));
    }
}
// -------------------------------------------------------

const drawBubbles = () => {
    drawnBubbles.forEach(b => {
        const driftX = Math.sin(b.age * bubbleDriftSpeed + b.driftPhaseX) * bubbleDriftAmount;
        const driftY = Math.cos(b.age * bubbleDriftSpeed + b.driftPhaseY) * bubbleDriftAmount;

        b.x += b.vx * b.speed + driftX;
        b.y += b.vy * b.speed + driftY;
        b.age += 1;
        // update rotation: per-bubble base spin plus global spin control
        b.rotation += b.spinBase + bubbleSpin;
        const pulse = Math.sin(b.age * b.radiusNoiseFreq * bubblePulseSpeed + b.radiusNoisePhase);
        const dynamicRadius = (b.baseRadius + pulse * b.sizeAmp * bubblePulseAmount) * bubbleSizeScale;

        b.radiusH = Math.max(2, dynamicRadius);
        b.radiusW = b.radiusH;

        ctx.shadowBlur = bubbleGlow;
        ctx.shadowColor = rgbaColor(b.color, Math.max(0.2, bubbleAlpha));
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rotation);
        ctx.beginPath();
        // draw rotated shape centered at 0,0
        if (bubbleRoundness < 0.95) {
            // rounded rectangle / square-like
            const w = b.radiusH * 2;
            const h = b.radiusW * 2;
            const r = Math.max(0, Math.min(w, h) * bubbleRoundness);
            // rounded rect path centered at 0,0
            const x0 = -w / 2;
            const y0 = -h / 2;
            if (r > 0) {
                ctx.moveTo(x0 + r, y0);
                ctx.arcTo(x0 + w, y0, x0 + w, y0 + h, r);
                ctx.arcTo(x0 + w, y0 + h, x0, y0 + h, r);
                ctx.arcTo(x0, y0 + h, x0, y0, r);
                ctx.arcTo(x0, y0, x0 + w, y0, r);
            } else {
                ctx.rect(x0, y0, w, h);
            }
        } else {
            // full ellipse (circular/oval)
            ctx.ellipse(0, 0, b.radiusH, b.radiusW, 0, 0, 2 * Math.PI);
        }
        ctx.fillStyle = rgbaColor(b.color, bubbleAlpha);
        ctx.fill();
        if (bubbleStrokeEnabled && bubbleStrokeSize > 0) {
            ctx.lineWidth = bubbleStrokeSize;
            ctx.strokeStyle = getStrokeColor(b);
            ctx.stroke();
        }
        ctx.restore();
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
        // ctx.lineWidth = 1;
        // ctx.strokeStyle = 'rgba(27, 42, 27, 0.5)';
        // ctx.stroke();
        ctx.closePath();

    });

    const maxAgeFrames = Math.max(1, Math.round(bubbleLifetime * 60));
    drawnBubbles = drawnBubbles.filter(b =>
        b.age < maxAgeFrames &&
        b.x + b.radiusH > 0 &&
        b.x - b.radiusH < $canvas.width &&
        b.y + b.radiusW > 0 &&
        b.y - b.radiusW < $canvas.height
    );
}


// const newFunction = () => {
//     const smth = 100;
//     const smth2 = 300;
//     const wow = Math.random() * (smth2 - smth) + smth;
//     console.log(wow);
// }


const init = () => {
    time += 1;
    updateColorTransition();
    updateAutoMouse();
    randomWalker();
    // ctx.clearRect(0, 0, $canvas.width, $canvas.height);

    // wanderMovement();
    // noiseMovement();
    drawBubbles();
    requestAnimationFrame(init);
};

pickAutoMouseTarget();

init();