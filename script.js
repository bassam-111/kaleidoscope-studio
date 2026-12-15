// ============================================
// KALEIDOSCOPE CONFIGURATION
// ============================================

const config = {
    segments: 8,
    minSegments: 3,
    maxSegments: 36,
    particleCount: 300,
    hueShift: 0,
    hueSpeed: 0.3,
    rotationSpeed: 0,
    scale: 1,
    targetRotation: 0,
    targetScale: 1,
    animationSpeed: 1,
    bloomIntensity: 0.85,
    showConnections: true,
    showTrails: true,
    showGeometry: true,
    showMandala: true,
    showGlow: true,
    particlePhysics: true,
    colorPreset: 'neon',
    layerRotation: 0,
    warpFactor: 0,
    complexity: 0.7,
    chromaticAberration: 0.3,
    autoMode: false,
    frozen: false,
    globalRotation: 0
};

const colorPresets = {
    neon: { hueBase: 280, hueRange: 80, saturation: 95, vibrance: 1.2 },
    fire: { hueBase: 15, hueRange: 45, saturation: 100, vibrance: 1.3 },
    ocean: { hueBase: 200, hueRange: 60, saturation: 85, vibrance: 1.0 },
    sunset: { hueBase: 25, hueRange: 65, saturation: 90, vibrance: 1.1 },
    aurora: { hueBase: 150, hueRange: 140, saturation: 80, vibrance: 1.2 },
    cyber: { hueBase: 180, hueRange: 90, saturation: 98, vibrance: 1.4 },
    midnight: { hueBase: 240, hueRange: 40, saturation: 75, vibrance: 0.9 },
    rainbow: { hueBase: 0, hueRange: 360, saturation: 95, vibrance: 1.3 }
};

// ============================================
// CANVAS SETUP
// ============================================

const canvas = document.getElementById('kaleidoscope');
const ctx = canvas.getContext('2d', { alpha: false });
let width, height, centerX, centerY, maxRadius;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    centerX = width / 2;
    centerY = height / 2;
    maxRadius = Math.sqrt(centerX * centerX + centerY * centerY);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ============================================
// PARTICLE SYSTEM
// ============================================

class Particle {
    constructor() {
        this.reset();
        // Assign random shape type
        this.shapeType = Math.floor(Math.random() * 4); // 0: circle, 1: star, 2: triangle, 3: square
    }
    
    reset() {
        // Random position in polar coordinates
        this.angle = Math.random() * Math.PI * 2;
        this.distance = Math.random() * maxRadius * 0.6;
        
        // Movement properties with more variation
        this.angleSpeed = (Math.random() - 0.5) * 0.03;
        this.distanceSpeed = (Math.random() - 0.5) * 3;
        this.orbitRadius = Math.random() * 50 + 20;
        this.orbitAngle = Math.random() * Math.PI * 2;
        this.orbitSpeed = (Math.random() - 0.5) * 0.05;
        
        // Visual properties
        this.size = Math.random() * 5 + 2;
        this.hueOffset = Math.random() * 60 - 30;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.pulseSpeed = Math.random() * 0.08 + 0.02;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }
    
    update(deltaTime) {
        // deltaTime is normalised to 60fps (~1 at 60fps, ~2 at 30fps):
        // multiply movement by it so speed is frame-rate independent.
        // Frozen pauses motion; physics off pauses position only.
        const dt = deltaTime || 1;
        const speed = config.animationSpeed;
        if (config.frozen) return; // Freeze: motion and colour hold still
        if (!config.particlePhysics) {
            this.pulsePhase += this.pulseSpeed * speed * dt;
            this.rotation += this.rotationSpeed * speed * dt;
            return;
        }

        // Update position with orbital motion
        this.angle += this.angleSpeed * speed * dt;
        this.distance += this.distanceSpeed * speed * dt;
        this.orbitAngle += this.orbitSpeed * speed * dt;

        // Pulse and rotation effects
        this.pulsePhase += this.pulseSpeed * speed * dt;
        this.rotation += this.rotationSpeed * speed * dt;
        
        // Add warp effect
        const warpInfluence = config.warpFactor * Math.sin(this.angle * 3 + this.pulsePhase);
        this.distance += warpInfluence * dt;
        
        // Wrap distance to create infinite effect
        if (this.distance > maxRadius) {
            this.distance = 0;
        } else if (this.distance < 0) {
            this.distance = maxRadius;
        }
    }
    
    // Convert polar to cartesian coordinates with orbital offset
    getPosition() {
        const orbitX = Math.cos(this.orbitAngle) * this.orbitRadius * 0.3;
        const orbitY = Math.sin(this.orbitAngle) * this.orbitRadius * 0.3;
        
        return {
            x: Math.cos(this.angle) * this.distance + orbitX,
            y: Math.sin(this.angle) * this.distance + orbitY
        };
    }
    
    // Draw particle based on its shape type
    draw(ctx, pos, size, color) {
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(this.rotation);
        
        switch(this.shapeType) {
            case 0: // Circle
                this.drawCircle(ctx, size, color);
                break;
            case 1: // Star
                this.drawStar(ctx, size, color);
                break;
            case 2: // Triangle
                this.drawTriangle(ctx, size, color);
                break;
            case 3: // Square
                this.drawSquare(ctx, size, color);
                break;
        }
        
        ctx.restore();
    }
    
    drawCircle(ctx, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawStar(ctx, size, color) {
        const spikes = 5;
        const outerRadius = size;
        const innerRadius = size * 0.4;
        
        ctx.fillStyle = color;
        ctx.beginPath();
        
        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (Math.PI / spikes) * i;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        
        ctx.closePath();
        ctx.fill();
    }
    
    drawTriangle(ctx, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size * 0.866, size * 0.5);
        ctx.lineTo(-size * 0.866, size * 0.5);
        ctx.closePath();
        ctx.fill();
    }
    
    drawSquare(ctx, size, color) {
        ctx.fillStyle = color;
        ctx.fillRect(-size * 0.7, -size * 0.7, size * 1.4, size * 1.4);
    }
}

// Create particle array
let particles = [];
for (let i = 0; i < config.particleCount; i++) {
    particles.push(new Particle());
}

// ============================================
// COLOR SYSTEM
// ============================================

function getGradientColor(particle, hueBase) {
    const preset = colorPresets[config.colorPreset];
    
    // Calculate hue based on preset and particle properties
    const rawHue = preset.hueBase + (hueBase % preset.hueRange) + particle.hueOffset + config.hueShift + config.chromaticAberration * 40 * Math.sin(particle.pulsePhase);
    const hue = KaleidoLogic.wrapHue(rawHue);
    const saturation = KaleidoLogic.clampSaturation(preset.saturation + Math.sin(particle.pulsePhase) * 10);
    const lightness = 50 + Math.cos(particle.pulsePhase * 0.5) * 25;
    
    return `hsla(${hue}, ${saturation}%, ${lightness}%, ${particle.opacity})`;
}

// Apply color preset
function applyColorPreset(presetName) {
    config.colorPreset = presetName;
    // getGradientColor/drawConnections already add preset.hueBase, so
    // hueShift (the animated offset) must restart at 0, not hueBase,
    // or the preset hue is counted twice.
    config.hueShift = 0;
}

// Randomize color scheme
function randomizeColors() {
    const presetNames = Object.keys(colorPresets);
    const randomPreset = presetNames[Math.floor(Math.random() * presetNames.length)];
    applyColorPreset(randomPreset);
    config.hueSpeed = (Math.random() - 0.5) * 0.8;
}

// ============================================
// KALEIDOSCOPE RENDERING
// ============================================

function drawKaleidoscope() {
    // Clear canvas with adjustable fade effect for trails
    const trailOpacity = config.showTrails ? 0.08 : 0.3;
    ctx.fillStyle = `rgba(10, 10, 21, ${trailOpacity})`;
    ctx.fillRect(0, 0, width, height);
    
    // Move origin to center
    ctx.save();
    ctx.translate(centerX, centerY);
    
    // Apply global rotation and scale
    ctx.rotate(config.rotationSpeed);
    ctx.scale(config.scale, config.scale);
    
    // Calculate angle for each symmetry segment
    const segmentAngle = KaleidoLogic.segmentAngle(config.segments);
    
    // Secondary layer rotation for depth
    if (!config.frozen) config.layerRotation += 0.001 * config.animationSpeed;
    
    // Connections are computed ONCE per frame (not once per segment):
    // positions are in base space and each segment just rotates the
    // context, so the same list is valid for every segment.
    const connections = config.showConnections ? computeConnections() : [];

    // Draw each symmetry segment
    for (let segment = 0; segment < config.segments; segment++) {
        ctx.save();
        
        // Rotate to current segment
        ctx.rotate(segment * segmentAngle);
        
        // Add secondary rotation to some segments for depth
        if (segment % 2 === 0) {
            ctx.rotate(config.layerRotation);
        }
        
        const hue = segment * (360 / config.segments);
        
        // Draw connections between nearby particles (precomputed once)
        if (config.showConnections) {
            drawConnections(connections, hue);
        }
        
        // Draw particles in this segment
        particles.forEach(particle => {
            const pos = particle.getPosition();
            const size = particle.size * (1 + Math.sin(particle.pulsePhase) * 0.4);
            const color = getGradientColor(particle, hue);
            
            // Draw bloom/glow effect
            if (config.showGlow && config.bloomIntensity > 0) {
                const glowSize = size * (3 + config.bloomIntensity * 2);
                const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, glowSize);
                gradient.addColorStop(0, color);
                gradient.addColorStop(0.4, color.replace(/[\d.]+\)$/, `${particle.opacity * 0.3})`));
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, glowSize, 0, Math.PI * 2);
                ctx.fill();
            }
            
            // Draw particle shape
            if (config.showGeometry) {
                particle.draw(ctx, pos, size, color);
            } else {
                // Fallback to circle
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
                ctx.fill();
            }
            
            // Mirror reflection for kaleidoscope effect (Mandala toggle)
            if (config.showMandala) {
            ctx.save();
            // Mirror by drawing at -pos.y below; do NOT also ctx.scale(1, -1),
            // which would double-negate y and draw on top of the original.

            if (config.showGlow && config.bloomIntensity > 0) {
                const glowSize = size * (3 + config.bloomIntensity * 2);
                const gradient = ctx.createRadialGradient(pos.x, -pos.y, 0, pos.x, -pos.y, glowSize);
                gradient.addColorStop(0, color);
                gradient.addColorStop(0.4, color.replace(/[\d.]+\)$/, `${particle.opacity * 0.3})`));
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(pos.x, -pos.y, glowSize, 0, Math.PI * 2);
                ctx.fill();
            }
            
            if (config.showGeometry) {
                particle.draw(ctx, { x: pos.x, y: -pos.y }, size, color);
            } else {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(pos.x, -pos.y, size, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.restore();
            }
        });
        
        ctx.restore();
    }
    
    ctx.restore();
}

// Compute nearby-particle pairs ONCE per frame. Complexity slider
// widens the connection distance (50 + complexity*100 px).
function computeConnections() {
    const connectionDistance = KaleidoLogic.connectionDistance(config.complexity);
    const connections = [];
    for (let i = 0; i < particles.length; i++) {
        const pos1 = particles[i].getPosition();
        for (let j = i + 1; j < particles.length; j++) {
            const pos2 = particles[j].getPosition();
            const dx = pos2.x - pos1.x;
            const dy = pos2.y - pos1.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < connectionDistance) {
                connections.push({
                    x1: pos1.x, y1: pos1.y, x2: pos2.x, y2: pos2.y,
                    opacity: (1 - distance / connectionDistance) * 0.3 * particles[i].opacity,
                });
            }
        }
    }
    return connections;
}

// Draw a precomputed connection list (same list, every segment).
function drawConnections(connections, hue) {
    const preset = colorPresets[config.colorPreset];
    const connectionHue = (((preset.hueBase + hue + config.hueShift) % 360) + 360) % 360;
    ctx.strokeStyle = `hsla(${connectionHue}, ${preset.saturation}%, 60%, 1)`;
    ctx.lineWidth = 0.5;
    for (const c of connections) {
        ctx.globalAlpha = c.opacity;
        ctx.beginPath();
        ctx.moveTo(c.x1, c.y1);
        ctx.lineTo(c.x2, c.y2);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
}

// ============================================
// ANIMATION LOOP
// ============================================

let lastTime = performance.now();
let lastFpsUpdate = 0;

function animate(currentTime) {
    // Normalize to 60fps; clamp so returning to a backgrounded tab
    // does not teleport particles.
    const deltaTime = Math.min((currentTime - lastTime) / 16.67, 3);
    lastTime = currentTime;
    // Live FPS / particle counters (were static text before).
    if (currentTime - lastFpsUpdate > 500) {
        lastFpsUpdate = currentTime;
        const fpsEl = document.getElementById('fpsCounter');
        const countEl = document.getElementById('particleCounter');
        if (fpsEl) fpsEl.textContent = Math.round(1000 / Math.max(16.67 * deltaTime, 1));
        if (countEl) countEl.textContent = particles.length;
    }
    
    // Update particles
    particles.forEach(particle => particle.update(deltaTime));
    
    // Smooth interpolation for rotation and scale
    config.rotationSpeed += (config.targetRotation - config.rotationSpeed) * 0.05;
    config.scale += (config.targetScale - config.scale) * 0.05;
    
    // Auto mode: slow automatic sway; frozen pauses colour cycling too.
    if (config.autoMode) {
        config.targetRotation = Math.sin(currentTime * 0.0002) * 0.03;
    }
    if (!config.frozen) {
        config.hueShift = (config.hueShift + config.hueSpeed * config.animationSpeed * deltaTime) % 360;
    }
    
    // Add subtle warp pulsing
    config.warpFactor = Math.sin(currentTime * 0.0005) * 2;
    
    // Render kaleidoscope
    drawKaleidoscope();
    
    requestAnimationFrame(animate);
}

// Start animation
animate(performance.now());

// ============================================
// UI CONTROLS
// ============================================

// Segment slider
const segmentSlider = document.getElementById('segmentSlider');
const segmentValue = document.getElementById('segmentValue');
segmentSlider.addEventListener('input', (e) => {
    config.segments = parseInt(e.target.value);
    segmentValue.textContent = config.segments;
});

// Particle count slider
const particleSlider = document.getElementById('particleSlider');
const particleValue = document.getElementById('particleValue');
particleSlider.addEventListener('input', (e) => {
    const newCount = parseInt(e.target.value);
    config.particleCount = newCount;
    
    // Adjust particle array
    if (particles.length < newCount) {
        while (particles.length < newCount) {
            particles.push(new Particle());
        }
    } else {
        particles.length = newCount;
    }
    
    particleValue.textContent = newCount;
});

// Animation speed slider
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
speedSlider.addEventListener('input', (e) => {
    config.animationSpeed = parseFloat(e.target.value);
    speedValue.textContent = config.animationSpeed.toFixed(1) + 'x';
});

// Bloom intensity slider
const bloomSlider = document.getElementById('bloomSlider');
const bloomValue = document.getElementById('bloomValue');
bloomSlider.addEventListener('input', (e) => {
    config.bloomIntensity = parseInt(e.target.value) / 100;
    bloomValue.textContent = e.target.value + '%';
});

// Color preset buttons
document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        applyColorPreset(e.currentTarget.dataset.preset);
        document.querySelectorAll('.preset-btn').forEach(b => b.style.opacity = '1');
        e.currentTarget.style.opacity = '0.5';
    });
});

// Toggle checkboxes
document.getElementById('connectionsToggle').addEventListener('change', (e) => {
    config.showConnections = e.target.checked;
});

document.getElementById('trailsToggle').addEventListener('change', (e) => {
    config.showTrails = e.target.checked;
});

document.getElementById('geometryToggle').addEventListener('change', (e) => {
    config.showGeometry = e.target.checked;
});

// --- Previously dead controls (now wired) ---
document.getElementById('mandalaToggle').addEventListener('change', (e) => {
    config.showMandala = e.target.checked;
});

document.getElementById('particlePhysicsToggle').addEventListener('change', (e) => {
    config.particlePhysics = e.target.checked;
});

document.getElementById('glowToggle').addEventListener('change', (e) => {
    config.showGlow = e.target.checked;
});

document.getElementById('autoModeBtn').addEventListener('click', (e) => {
    config.autoMode = !config.autoMode;
    e.currentTarget.classList.toggle('active', config.autoMode);
    e.currentTarget.querySelector('.text').textContent = config.autoMode ? 'Auto ✓' : 'Auto';
});

document.getElementById('explosionBtn').addEventListener('click', () => {
    // Burst: scatter every particle outward from the centre.
    particles.forEach(p => {
        p.reset();
        p.distanceSpeed = (Math.random() - 0.5) * 12;
        p.angleSpeed = (Math.random() - 0.5) * 0.08;
    });
});

document.getElementById('freezeBtn').addEventListener('click', (e) => {
    config.frozen = !config.frozen;
    e.currentTarget.classList.toggle('active', config.frozen);
    e.currentTarget.querySelector('.text').textContent = config.frozen ? 'Frozen' : 'Freeze';
});

document.getElementById('fullscreenBtn').addEventListener('click', () => {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    }
});

// Rotation slider: tilts the whole kaleidoscope (via targetRotation).
const rotationSlider = document.getElementById('rotationSlider');
const rotationValue = document.getElementById('rotationValue');
rotationSlider.addEventListener('input', (e) => {
    const pct = parseInt(e.target.value);
    config.targetRotation = (pct - 50) / 50 * 0.05;
    rotationValue.textContent = pct + '%';
});

// Complexity slider: widens/narrows the connection distance.
const complexitySlider = document.getElementById('complexitySlider');
const complexityValue = document.getElementById('complexityValue');
complexitySlider.addEventListener('input', (e) => {
    config.complexity = parseInt(e.target.value) / 100;
    complexityValue.textContent = e.target.value + '%';
});

// Chromatic slider: widens the hue spread between particles.
const chromaticSlider = document.getElementById('chromaticSlider');
const chromaticValue = document.getElementById('chromaticValue');
chromaticSlider.addEventListener('input', (e) => {
    config.chromaticAberration = parseInt(e.target.value) / 100;
    chromaticValue.textContent = e.target.value + '%';
});

// Action buttons
document.getElementById('randomizeBtn').addEventListener('click', () => {
    randomizeColors();
    config.segments = Math.floor(Math.random() * (config.maxSegments - config.minSegments + 1)) + config.minSegments;
    config.animationSpeed = Math.random() * 2 + 0.5;
    config.bloomIntensity = Math.random() * 0.8 + 0.2;
    
    // Update UI
    segmentSlider.value = config.segments;
    segmentValue.textContent = config.segments;
    speedSlider.value = config.animationSpeed;
    speedValue.textContent = config.animationSpeed.toFixed(1) + 'x';
    bloomSlider.value = Math.round(config.bloomIntensity * 100);
    bloomValue.textContent = Math.round(config.bloomIntensity * 100) + '%';
    
    // Shuffle particles
    particles.forEach(p => {
        if (Math.random() > 0.5) p.reset();
    });
});

document.getElementById('screenshotBtn').addEventListener('click', () => {
    // Create download link
    canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `kaleidoscope-${Date.now()}.png`;
        a.click();
        URL.revokeObjectURL(url);
    });
});

document.getElementById('resetBtn').addEventListener('click', () => {
    // Reset to the actual initial defaults (config + index.html):
    // 8 segments, 300 particles, 1x speed, 85% bloom.
    config.segments = 8;
    config.particleCount = 300;
    config.animationSpeed = 1;
    config.bloomIntensity = 0.85;
    config.hueSpeed = 0.3;
    config.rotationSpeed = 0;
    config.targetRotation = 0;
    config.scale = 1;
    config.targetScale = 1;
    config.showConnections = true;
    config.showTrails = true;
    config.showGeometry = true;
    config.showMandala = true;
    config.particlePhysics = true;
    config.showGlow = true;
    config.autoMode = false;
    config.frozen = false;
    config.complexity = 0.7;
    config.chromaticAberration = 0.3;
    applyColorPreset('neon');

    // Resize the particle array to match, then reset each particle.
    while (particles.length < config.particleCount) {
        particles.push(new Particle());
    }
    particles.length = config.particleCount;
    particles.forEach(p => p.reset());

    // Update UI to match the reset config, including the Auto/Freeze
    // button labels and active classes.
    segmentSlider.value = 8;
    segmentValue.textContent = '8';
    particleSlider.value = 300;
    particleValue.textContent = '300';
    speedSlider.value = 1;
    speedValue.textContent = '1.0x';
    bloomSlider.value = 85;
    bloomValue.textContent = '85%';
    document.getElementById('connectionsToggle').checked = true;
    document.getElementById('trailsToggle').checked = true;
    document.getElementById('geometryToggle').checked = true;
    document.getElementById('mandalaToggle').checked = true;
    document.getElementById('particlePhysicsToggle').checked = true;
    document.getElementById('glowToggle').checked = true;
    document.getElementById('rotationSlider').value = 50;
    document.getElementById('rotationValue').textContent = '50%';
    document.getElementById('complexitySlider').value = 70;
    document.getElementById('complexityValue').textContent = '70%';
    document.getElementById('chromaticSlider').value = 30;
    document.getElementById('chromaticValue').textContent = '30%';
    const autoBtn = document.getElementById('autoModeBtn');
    autoBtn.classList.remove('active');
    autoBtn.querySelector('.text').textContent = 'Auto';
    const freezeBtn = document.getElementById('freezeBtn');
    freezeBtn.classList.remove('active');
    freezeBtn.querySelector('.text').textContent = 'Freeze';
    document.querySelectorAll('.preset-btn').forEach(b => b.style.opacity = '1');
});

// Toggle controls panel
document.getElementById('toggleControls').addEventListener('click', (e) => {
    const controls = document.querySelector('.controls');
    controls.classList.toggle('collapsed');
    e.target.textContent = controls.classList.contains('collapsed') ? '+' : '−';
});

// ============================================
// MOUSE & TOUCH INTERACTION
// ============================================

let mouseX = centerX;
let mouseY = centerY;
let touchCount = 0;

function updateInteraction(x, y) {
    mouseX = x;
    mouseY = y;
    
    // Calculate rotation based on horizontal position
    const normalizedX = (x - centerX) / centerX; // -1 to 1
    config.targetRotation = normalizedX * 0.03;
    
    // Calculate scale based on vertical position
    const normalizedY = (y - centerY) / centerY; // -1 to 1
    config.targetScale = 1 + normalizedY * 0.5;
    
    // Adjust particle speeds based on distance from center
    const distanceFromCenter = Math.sqrt(
        Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
    );
    const speedMultiplier = 1 + (distanceFromCenter / maxRadius) * 3;
    
    particles.forEach((particle, index) => {
        // Only update some particles for performance
        if (index % 3 === 0) {
            particle.angleSpeed = (Math.random() - 0.5) * 0.03 * speedMultiplier;
        }
    });
}

// Mouse events
canvas.addEventListener('mousemove', (e) => {
    updateInteraction(e.clientX, e.clientY);
});

canvas.addEventListener('click', () => {
    randomizeColors();
    
    // Randomize segment count
    config.segments = Math.floor(Math.random() * (config.maxSegments - config.minSegments + 1)) + config.minSegments;
    segmentValue.textContent = config.segments;
    segmentSlider.value = config.segments;
    
    // Explosive effect - reset some particles
    const resetCount = Math.floor(particles.length / 2);
    for (let i = 0; i < resetCount; i++) {
        particles[Math.floor(Math.random() * particles.length)].reset();
    }
    
    // Visual pulse effect
    config.targetScale = 1.3;
    setTimeout(() => config.targetScale = 1, 200);
});

// Touch events for mobile
let lastTouchX = 0;
let lastTouchY = 0;

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    touchCount = e.touches.length;
    
    if (touchCount === 1) {
        const touch = e.touches[0];
        updateInteraction(touch.clientX, touch.clientY);
    } else if (touchCount === 2) {
        // Multi-touch: pinch to zoom effect
        const touch1 = e.touches[0];
        const touch2 = e.touches[1];
        
        const distance = Math.sqrt(
            Math.pow(touch2.clientX - touch1.clientX, 2) +
            Math.pow(touch2.clientY - touch1.clientY, 2)
        );
        
        config.targetScale = Math.max(0.5, Math.min(2, distance / 300));
    }
}, { passive: false });

canvas.addEventListener('touchstart', (e) => {
    touchCount = e.touches.length;
    const touch = e.touches[0];
    lastTouchX = touch.clientX;
    lastTouchY = touch.clientY;
    updateInteraction(touch.clientX, touch.clientY);
});

canvas.addEventListener('touchend', (e) => {
    touchCount = e.touches.length;
    if (touchCount === 0) {
        config.targetScale = 1;
    }
});

// ============================================
// KEYBOARD CONTROLS
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        // Increase segments
        if (config.segments < config.maxSegments) {
            config.segments++;
            segmentValue.textContent = config.segments;
            segmentSlider.value = config.segments;
        }
    } else if (e.key === 'ArrowDown') {
        // Decrease segments
        if (config.segments > config.minSegments) {
            config.segments--;
            segmentValue.textContent = config.segments;
            segmentSlider.value = config.segments;
        }
    } else if (e.key === 'ArrowLeft') {
        // Decrease speed
        config.animationSpeed = Math.max(0.1, config.animationSpeed - 0.1);
        speedValue.textContent = config.animationSpeed.toFixed(1) + 'x';
        speedSlider.value = config.animationSpeed;
    } else if (e.key === 'ArrowRight') {
        // Increase speed
        config.animationSpeed = Math.min(5, config.animationSpeed + 0.1);
        speedValue.textContent = config.animationSpeed.toFixed(1) + 'x';
        speedSlider.value = config.animationSpeed;
    } else if (e.key === ' ') {
        // Spacebar to randomize
        e.preventDefault();
        document.getElementById('randomizeBtn').click();
    } else if (e.key === 'c' || e.key === 'C') {
        // Toggle connections
        config.showConnections = !config.showConnections;
        document.getElementById('connectionsToggle').checked = config.showConnections;
    } else if (e.key === 't' || e.key === 'T') {
        // Toggle trails
        config.showTrails = !config.showTrails;
        document.getElementById('trailsToggle').checked = config.showTrails;
    } else if (e.key === 'g' || e.key === 'G') {
        // Toggle geometry
        config.showGeometry = !config.showGeometry;
        document.getElementById('geometryToggle').checked = config.showGeometry;
    } else if (e.key === 's' || e.key === 'S') {
        // Screenshot
        e.preventDefault();
        document.getElementById('screenshotBtn').click();
    } else if (e.key === 'r' || e.key === 'R') {
        // Reset
        document.getElementById('resetBtn').click();
    } else if (e.key === 'm' || e.key === 'M') {
        // Toggle mandala (mirror reflection)
        config.showMandala = !config.showMandala;
        document.getElementById('mandalaToggle').checked = config.showMandala;
    } else if (e.key === 'f' || e.key === 'F') {
        // Toggle fullscreen
        document.getElementById('fullscreenBtn').click();
    } else if (e.key >= '1' && e.key <= '8') {
        // Number keys for color presets
        const presets = ['neon', 'fire', 'ocean', 'sunset', 'aurora', 'cyber', 'midnight', 'rainbow'];
        const index = parseInt(e.key) - 1;
        if (index < presets.length) {
            applyColorPreset(presets[index]);
        }
    }
});

// ============================================
// INITIALIZATION
// ============================================

console.log('%c🎨 Kaleidoscope Studio initialized', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cControls:', 'color: #764ba2; font-weight: bold;');
console.log('• Mouse: Move to morph, Click to shuffle');
console.log('• Arrow keys: ↑↓ segments, ←→ speed');
console.log('• Letters: C=connections, T=trails, G=geometry, M=mirror, F=fullscreen, S=screenshot, R=reset');
console.log('• Numbers 1-8: Color presets');
console.log('• Space: Randomize all');
console.log('• Multi-touch: Pinch to zoom');
