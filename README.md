# Kids Paint & Animate Garden 🎨✨🌸

An interactive, high-fidelity single-page web application where children color templates of butterflies, cats, or bears online, select wing/coat pattern layouts, and then watch their uniquely colored animals come to life in a beautiful, animated 2D garden!

Live Demo: **[https://ibrezm1.github.io/kids-color-animate/](https://ibrezm1.github.io/kids-color-animate/)**

---

## 🎮 Game Flow
1. **Choose an Animal**: Select a Classic Butterfly shape, Swallowtail shape, Fairy Butterfly shape, Playful Cat, or Chubby Bear.
2. **Choose a Pattern**: Pick an overlay pattern (Classic Veins, Polka Dots, or Magic Stars) to segment the drawing canvas for coloring.
3. **Paint & Color**: Paint the animal using child-friendly color palettes, brush sizes, and standard Undo/Clear tools.
4. **Animate in Garden**: Watch the custom-colored creature walk, bounce, crawl, or fly around garden flowers for 1 minute before flying/walking away as the game ends!

---

## 🛠️ Detailed Architecture

The application is built completely client-side using **Vanilla HTML5, CSS3, and JavaScript**, making it perfectly optimized for serverless hostings like **GitHub Pages (`github.io`)** with zero backend runtime dependencies.

```mermaid
graph TD
    A[Welcome Screen] -->|Select Shape & Pattern| B[Coloring Canvas]
    B -->|Paint Strokes| C[Whiteboard Canvas + Stencil Overlay]
    C -->|Click Animate| D[Canvas Layer Segmenter]
    D -->|Mask & Crop| E[Offscreen Canvases: Left/Right/Body]
    E -->|Export DataURLs| F[Garden Stage DOM Insertion]
    F -->|CSS 3D Transforms / Keyframes| G[Active Garden Simulation]
```

### 1. Multi-Stage Layout Control
The app utilizes a Single Page Application (SPA) state engine (`state.currentStage`). Clicking buttons toggles CSS active classes to transition screens dynamically:
- `#onboarding-stage`: Configuration of templates and patterns.
- `#paint-stage`: Interactive drawing board.
- `#garden-stage`: Animated scenery layer.
- `#celebration-stage`: Celebration ending card.

### 2. High-Fidelity Drawing Engine
- Built on a high-density 2D `<canvas>` element (`500x500`).
- Supports mouse and touch events (`touchstart`, `touchmove`, `touchend`) for tablet compatibility.
- Implements a standard Undo Stack (`state.undoStack`) storing canvas frames as base64 DataURLs to let kids correct mistakes effortlessly.

### 3. Dynamic Texture Slicing & Masking
To animate the child's coloring customly:
- The app instantiates **three offscreen canvases** corresponding to the Left/Front Wing/Leg, Right/Back Wing/Leg, and the Main Body.
- It applies the selected animal's custom vector outline to `ctx.clip()`.
- It draws the user's paint canvas onto the clipped mask and redraws the black stencil boundaries on top to preserve clean details.
- It exports the three components as base64 PNGs and layers them absolutely on top of each other inside the animated container.

### 4. Hybrid CSS & Canvas Scenery Simulation
- **Background Scenery**: A responsive canvas (`#garden-background`) draws procedural wind clouds and static flower beds scaled to the visible container width.
- **Flight Simulation (Flying Animals)**: Butterfly nodes hover on sinusoidal easing paths towards random flowers, tilting dynamically using velocity-based CSS angles (`rotate()`) and changing size (`scale()`) using sine waves to simulate 3D perspective depth.
- **Walking Physics (Cat & Bear)**: Walks along the grass hill crest calculated dynamically via a curved trigonometric curve matching the background painting. Leg swings (`walker-leg`) and body bobs (`walker-bounce`) dynamically pause when stationary and run when moving.

---

## 🚀 How to Add New Animals (Extensibility)

The engine utilizes an extensible stencil registry `ANIMAL_REGISTRY` in `app.js`. To add a new animal (e.g. a bird):
1. **Register the Stencil**: Add a new key to `ANIMAL_REGISTRY` detailing `name` and `animationType` (`"flying"` or `"walking"`).
2. **Implement `drawStencil(ctx)`**: Define the 2D vector path outlines (using `ctx.bezierCurveTo`, `ctx.arc`, etc.).
3. **Implement `extractLayers(sourceCanvas)`**: Return clipped left, right, and body layers by wrapping the stencil paths in the offscreen canvas helper.

---

## 📦 Deployment Instructions

This app is zero-configuration and runs locally. To publish it to your GitHub Pages:
```bash
# Initialize git repository
git init

# Add all project source files
git add index.html style.css app.js README.md

# Commit
git commit -m "Initial commit of Paint and Animate Garden app"

# Set branch to main and link remote origin
git branch -M main
git remote add origin git@github.com:ibrezm1/kids-color-animate.git

# Push to your GitHub repository
git push -u origin main
```
Enable GitHub Pages inside your repository's settings pointing to the `main` branch to host it at `https://ibrezm1.github.io/kids-color-animate/`.
