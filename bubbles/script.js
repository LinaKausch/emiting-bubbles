const $canvas = document.getElementById('bubbly-canvas');
const ctx = $canvas.getContext('2d');

$canvas.width = window.innerWidth;
$canvas.height = window.innerHeight;

let position = { x: $canvas.width / 2, y: $canvas.height / 2 };
let target = { x: Math.random() * $canvas.width, y: Math.random() * $canvas.height };
let velocity = { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 }; // initial random velocity
const wanderStrength = 0.15;
const speed = 4;
let drawnBubbles = [];
let time = 0;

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

    return {
        x,
        y,
        vx: finalDirX,
        vy: finalDirY,
        speed: speed,
        baseRadius,
        sizeAmp,
        radiusNoiseFreq: 0.004,
        radiusNoiseAmp: 3,
        radiusNoisePhase: Math.random() * Math.PI * 1,
        growth: 0.18 + Math.random() * 0.24,
        age: 0,
        radiusH: baseRadius,
        radiusW: baseRadius,
        color: noiseColor(),
    }
};

// RANDOM COLORS
// -------------------------------------------------------
const color = [
    '#66f746',
    '#d72626',
    '#2d3bd7',
    '#111111',
    // '#4c8fdc',
    // '#444d7b',
]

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
    colorMix += colorTransitionSpeed;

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

    return `rgba(${r}, ${g}, ${b}, 0.9)`;
};

const randomColor = () => {
    return getSmoothPaletteColor();
}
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

    const r = Math.floor((Math.sin(time * 0.02) + 1) * 127.5);
    const g = Math.floor((Math.cos(time * 0.015 + 1) + 1) * 127.5);
    const b = Math.floor((Math.sin(time * 0.01 + 2) + 1) * 127.5);

    const pastelMix = 0.1;
    const pr = Math.floor(r * (1 - pastelMix) + 255 * pastelMix);
    const pg = Math.floor(g * (1 - pastelMix) + 255 * pastelMix);
    const pb = Math.floor(b * (1 - pastelMix) + 255 * pastelMix);

    return `rgba(${pr}, ${pg}, ${pb}, 0.9)`;
}
// -------------------------------------------------------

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
    // Spawn bubbles from mouse position
    drawnBubbles.push(createBubble(mousePos.x, mousePos.y, 0, 0));
}
// -------------------------------------------------------

const drawBubbles = () => {
    drawnBubbles.forEach(b => {
        b.x += b.vx * b.speed;
        b.y += b.vy * b.speed;
        b.age += 1;
        const pulse = Math.sin(b.age * b.radiusNoiseFreq + b.radiusNoisePhase);
        const dynamicRadius = b.baseRadius + pulse * b.sizeAmp;

        b.radiusH = Math.max(2, dynamicRadius);
        b.radiusW = b.radiusH;

        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.radiusH, b.radiusW, 0, 0, 2 * Math.PI);
        ctx.fillStyle = b.color;
        ctx.fill();
        // ctx.lineWidth = 1;
        // ctx.strokeStyle = 'rgba(27, 42, 27, 0.5)';
        // ctx.stroke();
        ctx.closePath();

    });

    drawnBubbles = drawnBubbles.filter(b =>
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