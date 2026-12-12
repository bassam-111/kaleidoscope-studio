# 🎨 Kaleidoscope Studio

A hobby kaleidoscope toy in vanilla JavaScript and HTML5 Canvas — no dependencies, no build step. Particles orbit in polar coordinates and are mirrored across symmetry segments; sliders and presets change how it looks.

## ✨ Features

### Visual Effects
- **Orbiting Particles** - Simple orbital motion (angle/distance speeds, no force simulation)
- **Mirror Reflection** - Each particle is also drawn mirrored (the "Mandala" toggle)
- **Chromatic Slider** - Widens the hue spread between particles (not a true RGB-split aberration)
- **Glow** - Adjustable radial-gradient glow intensity (0-100%)
- **Motion Trails** - Canvas fade effect
- **Particle Shapes** - Circle, Star, Triangle, Square
- **Connection Lines** - Lines between nearby particles
- **Pulsing** - Particle size/opacity pulse over time

### Controls

#### Sliders
- **Symmetry** (3-36): Number of kaleidoscope segments
- **Particles** (100-1000): Active particle count
- **Flow Speed** (0-5x): Animation speed multiplier
- **Bloom Glow** (0-100%): Glow effect intensity
- **Rotation** (0-100%): Global rotation amount
- **Complexity** (0-100%): Pattern intricacy level
- **Chromatic** (0-100%): Hue-spread strength

#### 8 Color Presets
1. **Neon** - Purple/Pink neon dreams
2. **Fire** - Red/Orange inferno
3. **Ocean** - Blue deep sea
4. **Sunset** - Golden hour warmth
5. **Aurora** - Green/Cyan northern lights
6. **Cyber** - Cyan/Purple cyberpunk
7. **Midnight** - Dark blue mystery
8. **Rainbow** - Full spectrum

#### Toggles
- ✓ Connections - Particle connection lines
- ✓ Trails - Motion trail effects
- ✓ Shapes - Geometric particle shapes
- ✓ Mandala - Mirrored reflection
- ✓ Physics - Orbital particle motion on/off
- ✓ Glow - Bloom & energy effects

#### Quick Actions
- 🎭 **Auto Mode** - Autonomous animation
- 💥 **Explode** - Particle explosion effect
- ❄️ **Freeze** - Pause particle motion

#### Main Actions
- 🎲 **Randomize All** - Shuffle everything
- 📸 **Capture** - Screenshot download
- ⛶ **Fullscreen** - Toggle fullscreen mode
- ↻ **Reset** - Return to defaults

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `↑` `↓` | Adjust segments |
| `←` `→` | Change speed |
| `Space` | Randomize all |
| `C` | Toggle connections |
| `T` | Toggle trails |
| `G` | Toggle shapes |
| `M` | Toggle mandala |
| `F` | Fullscreen |
| `S` | Screenshot |
| `R` | Reset |
| `1-8` | Color presets |

### Mouse & Touch

- **Move** - Transform pattern (rotation/scale follow cursor position)
- **Click** - Randomize colors/segments
- **Pinch** - Two-finger touch scales the pattern

## 🎯 Performance

- **FPS Counter** - Live frame-rate display (whatever your device manages; there is no guaranteed frame rate)
- **Particle Counter** - Active particle count
- More particles/segments = more drawing per frame, so lower the counts if it stutters. There is no adaptive-quality scaling.

## 🚀 Quick Start

1. Open `index.html` in a modern browser
2. Move your mouse to see the kaleidoscope transform
3. Click to randomize colors and patterns
4. Use sliders to fine-tune the experience
5. Try keyboard shortcuts for quick control
6. Enter fullscreen (F) for a bigger view

## 💡 Tips

- **Auto Mode** slowly sways the rotation on its own
- **Explosion effect** adds energy bursts to particles
- **Complexity slider** dramatically changes pattern density
- **Chromatic slider** widens the colour spread
- **Freeze mode** pauses particle motion and colour cycling
- **Screenshot** captures perfect moments
- Combine multiple presets with manual hue shifts

## 🎨 Technical Details

- Pure vanilla JavaScript - no dependencies (one Google Font is loaded in index.html)
- HTML5 Canvas 2D
- Particles in polar coordinates with orbital offsets
- Each symmetry segment redraws the same particles rotated; connections are computed once per frame
- Frame-rate-independent movement (delta-time scaled, clamped after tab switches)

A small portfolio/hobby project. Open `index.html` and play with the sliders.
