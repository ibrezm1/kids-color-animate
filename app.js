// Animal and Stencil Registry (Extensible for future animals like cats, bears)
const ANIMAL_REGISTRY = {
  butterfly: {
    name: "Classic Butterfly",
    drawStencil: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Antennas
      ctx.beginPath();
      ctx.moveTo(250, 130);
      ctx.quadraticCurveTo(230, 80, 210, 90);
      ctx.moveTo(250, 130);
      ctx.quadraticCurveTo(270, 80, 290, 90);
      ctx.stroke();

      // Left Wing
      ctx.beginPath();
      ctx.moveTo(245, 160);
      ctx.bezierCurveTo(150, 60, 60, 120, 100, 240);
      ctx.bezierCurveTo(70, 320, 130, 420, 245, 340);
      ctx.closePath();
      ctx.stroke();

      // Right Wing
      ctx.beginPath();
      ctx.moveTo(255, 160);
      ctx.bezierCurveTo(350, 60, 440, 120, 400, 240);
      ctx.bezierCurveTo(430, 320, 370, 420, 255, 340);
      ctx.closePath();
      ctx.stroke();

      // Body (Center)
      ctx.beginPath();
      ctx.ellipse(250, 250, 15, 100, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#2f3542";
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    },
    animationType: "flying",
    extractLayers: (sourceCanvas) => {
      const layers = { left: null, right: null, body: null };

      const createClippedSegment = (width, height, drawClipPath) => {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext("2d");

        ctx.save();
        drawClipPath(ctx);
        ctx.clip();
        ctx.drawImage(sourceCanvas, 0, 0);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = "#2f3542";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        drawClipPath(ctx);
        ctx.stroke();
        ctx.restore();

        return offscreen.toDataURL();
      };

      layers.left = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.moveTo(245, 160);
        ctx.bezierCurveTo(150, 60, 60, 120, 100, 240);
        ctx.bezierCurveTo(70, 320, 130, 420, 245, 340);
        ctx.closePath();
      });

      layers.right = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.moveTo(255, 160);
        ctx.bezierCurveTo(350, 60, 440, 120, 400, 240);
        ctx.bezierCurveTo(430, 320, 370, 420, 255, 340);
        ctx.closePath();
      });

      layers.body = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(250, 250, 15, 100, 0, 0, Math.PI * 2);
        ctx.moveTo(250, 130);
        ctx.quadraticCurveTo(230, 80, 210, 90);
        ctx.moveTo(250, 130);
        ctx.quadraticCurveTo(270, 80, 290, 90);
      });

      return layers;
    }
  },
  swallowtail: {
    name: "Swallowtail Butterfly",
    animationType: "flying",
    drawStencil: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Antennas
      ctx.beginPath();
      ctx.moveTo(250, 130);
      ctx.quadraticCurveTo(230, 80, 210, 90);
      ctx.moveTo(250, 130);
      ctx.quadraticCurveTo(270, 80, 290, 90);
      ctx.stroke();

      // Left Wing
      ctx.beginPath();
      ctx.moveTo(245, 160);
      ctx.bezierCurveTo(150, 60, 50, 80, 100, 220);
      ctx.bezierCurveTo(40, 280, 70, 430, 150, 380);
      ctx.lineTo(245, 340);
      ctx.closePath();
      ctx.stroke();

      // Right Wing
      ctx.beginPath();
      ctx.moveTo(255, 160);
      ctx.bezierCurveTo(350, 60, 450, 80, 400, 220);
      ctx.bezierCurveTo(460, 280, 430, 430, 350, 380);
      ctx.lineTo(255, 340);
      ctx.closePath();
      ctx.stroke();

      // Body
      ctx.beginPath();
      ctx.ellipse(250, 250, 15, 100, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#2f3542";
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    },
    extractLayers: (sourceCanvas) => {
      const layers = { left: null, right: null, body: null };

      const createClippedSegment = (width, height, drawClipPath) => {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext("2d");

        ctx.save();
        drawClipPath(ctx);
        ctx.clip();
        ctx.drawImage(sourceCanvas, 0, 0);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = "#2f3542";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        drawClipPath(ctx);
        ctx.stroke();
        ctx.restore();

        return offscreen.toDataURL();
      };

      layers.left = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.moveTo(245, 160);
        ctx.bezierCurveTo(150, 60, 50, 80, 100, 220);
        ctx.bezierCurveTo(40, 280, 70, 430, 150, 380);
        ctx.lineTo(245, 340);
        ctx.closePath();
      });

      layers.right = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.moveTo(255, 160);
        ctx.bezierCurveTo(350, 60, 450, 80, 400, 220);
        ctx.bezierCurveTo(460, 280, 430, 430, 350, 380);
        ctx.lineTo(255, 340);
        ctx.closePath();
      });

      layers.body = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(250, 250, 15, 100, 0, 0, Math.PI * 2);
        ctx.moveTo(250, 130);
        ctx.quadraticCurveTo(230, 80, 210, 90);
        ctx.moveTo(250, 130);
        ctx.quadraticCurveTo(270, 80, 290, 90);
      });

      return layers;
    }
  },
  fairy: {
    name: "Fairy Butterfly",
    animationType: "flying",
    drawStencil: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Antennas
      ctx.beginPath();
      ctx.moveTo(250, 130);
      ctx.quadraticCurveTo(230, 80, 210, 90);
      ctx.moveTo(250, 130);
      ctx.quadraticCurveTo(270, 80, 290, 90);
      ctx.stroke();

      // Left Wing
      ctx.beginPath();
      ctx.moveTo(245, 160);
      ctx.bezierCurveTo(130, 80, 30, 150, 120, 230);
      ctx.bezierCurveTo(60, 290, 120, 400, 245, 340);
      ctx.closePath();
      ctx.stroke();

      // Right Wing
      ctx.beginPath();
      ctx.moveTo(255, 160);
      ctx.bezierCurveTo(370, 80, 470, 150, 380, 230);
      ctx.bezierCurveTo(440, 290, 380, 400, 255, 340);
      ctx.closePath();
      ctx.stroke();

      // Body
      ctx.beginPath();
      ctx.ellipse(250, 250, 15, 100, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#2f3542";
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    },
    extractLayers: (sourceCanvas) => {
      const layers = { left: null, right: null, body: null };

      const createClippedSegment = (width, height, drawClipPath) => {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext("2d");

        ctx.save();
        drawClipPath(ctx);
        ctx.clip();
        ctx.drawImage(sourceCanvas, 0, 0);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = "#2f3542";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        drawClipPath(ctx);
        ctx.stroke();
        ctx.restore();

        return offscreen.toDataURL();
      };

      layers.left = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.moveTo(245, 160);
        ctx.bezierCurveTo(130, 80, 30, 150, 120, 230);
        ctx.bezierCurveTo(60, 290, 120, 400, 245, 340);
        ctx.closePath();
      });

      layers.right = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.moveTo(255, 160);
        ctx.bezierCurveTo(370, 80, 470, 150, 380, 230);
        ctx.bezierCurveTo(440, 290, 380, 400, 255, 340);
        ctx.closePath();
      });

      layers.body = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(250, 250, 15, 100, 0, 0, Math.PI * 2);
        ctx.moveTo(250, 130);
        ctx.quadraticCurveTo(230, 80, 210, 90);
        ctx.moveTo(250, 130);
        ctx.quadraticCurveTo(270, 80, 290, 90);
      });

      return layers;
    }
  },
  cat: {
    name: "Playful Cat",
    animationType: "walking",
    drawStencil: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Tail
      ctx.beginPath();
      ctx.moveTo(150, 260);
      ctx.bezierCurveTo(100, 240, 90, 160, 110, 130);
      ctx.stroke();

      // Torso Body (ellipse)
      ctx.beginPath();
      ctx.ellipse(240, 270, 85, 50, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Head
      ctx.beginPath();
      ctx.arc(330, 200, 40, 0, Math.PI * 2);
      ctx.stroke();

      // Left Ear
      ctx.beginPath();
      ctx.moveTo(300, 185);
      ctx.lineTo(295, 150);
      ctx.lineTo(318, 170);
      ctx.closePath();
      ctx.stroke();

      // Right Ear
      ctx.beginPath();
      ctx.moveTo(342, 170);
      ctx.lineTo(365, 150);
      ctx.lineTo(360, 185);
      ctx.closePath();
      ctx.stroke();

      // Whiskers left
      ctx.beginPath();
      ctx.moveTo(320, 205); ctx.lineTo(290, 200);
      ctx.moveTo(320, 210); ctx.lineTo(285, 210);
      ctx.stroke();

      // Whiskers right
      ctx.beginPath();
      ctx.moveTo(340, 205); ctx.lineTo(370, 200);
      ctx.moveTo(340, 210); ctx.lineTo(375, 210);
      ctx.stroke();

      // Background Legs (drawn slightly offset to simulate background)
      ctx.beginPath();
      ctx.ellipse(190, 340, 14, 25, 0, 0, Math.PI * 2);
      ctx.ellipse(290, 340, 14, 25, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Foreground Legs
      ctx.beginPath();
      ctx.ellipse(170, 340, 16, 27, 0, 0, Math.PI * 2);
      ctx.ellipse(310, 340, 16, 27, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    },
    extractLayers: (sourceCanvas) => {
      const layers = { left: null, right: null, body: null };

      const createClippedSegment = (width, height, drawClipPath) => {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext("2d");

        ctx.save();
        drawClipPath(ctx);
        ctx.clip();
        ctx.drawImage(sourceCanvas, 0, 0);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = "#2f3542";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        drawClipPath(ctx);
        ctx.stroke();
        ctx.restore();

        return offscreen.toDataURL();
      };

      // Foreground legs (swinging) -> mapped to left
      layers.left = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(170, 340, 16, 27, 0, 0, Math.PI * 2);
        ctx.ellipse(310, 340, 16, 27, 0, 0, Math.PI * 2);
      });

      // Background legs -> mapped to right
      layers.right = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(190, 340, 14, 25, 0, 0, Math.PI * 2);
        ctx.ellipse(290, 340, 14, 25, 0, 0, Math.PI * 2);
      });

      // Main body (neck, head, tail, ears) -> mapped to body
      layers.body = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        // Tail
        ctx.beginPath();
        ctx.moveTo(150, 260);
        ctx.bezierCurveTo(100, 240, 90, 160, 110, 130);
        ctx.stroke();
        // Torso Body
        ctx.beginPath();
        ctx.ellipse(240, 270, 85, 50, 0, 0, Math.PI * 2);
        // Head
        ctx.arc(330, 200, 40, 0, Math.PI * 2);
        // Ears
        ctx.moveTo(300, 185); ctx.lineTo(295, 150); ctx.lineTo(318, 170);
        ctx.moveTo(342, 170); ctx.lineTo(365, 150); ctx.lineTo(360, 185);
        // Whiskers
        ctx.moveTo(320, 205); ctx.lineTo(290, 200);
        ctx.moveTo(320, 210); ctx.lineTo(285, 210);
        ctx.moveTo(340, 205); ctx.lineTo(370, 200);
        ctx.moveTo(340, 210); ctx.lineTo(375, 210);
      });

      return layers;
    }
  },
  bear: {
    name: "Chubby Bear",
    animationType: "walking",
    drawStencil: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Tail
      ctx.beginPath();
      ctx.arc(105, 250, 12, 0, Math.PI * 2);
      ctx.stroke();

      // Big Chubby Torso Body
      ctx.beginPath();
      ctx.ellipse(220, 260, 110, 70, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Round Head
      ctx.beginPath();
      ctx.arc(330, 190, 52, 0, Math.PI * 2);
      ctx.stroke();

      // Snout
      ctx.beginPath();
      ctx.arc(355, 205, 16, 0, Math.PI * 2);
      ctx.stroke();

      // Ears round
      ctx.beginPath();
      ctx.arc(295, 150, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(360, 150, 18, 0, Math.PI * 2);
      ctx.stroke();

      // Background Legs (drawn slightly offset to simulate background)
      ctx.beginPath();
      ctx.ellipse(175, 345, 18, 30, 0, 0, Math.PI * 2);
      ctx.ellipse(280, 345, 18, 30, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Foreground Legs
      ctx.beginPath();
      ctx.ellipse(150, 345, 22, 32, 0, 0, Math.PI * 2);
      ctx.ellipse(305, 345, 22, 32, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    },
    extractLayers: (sourceCanvas) => {
      const layers = { left: null, right: null, body: null };

      const createClippedSegment = (width, height, drawClipPath) => {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext("2d");

        ctx.save();
        drawClipPath(ctx);
        ctx.clip();
        ctx.drawImage(sourceCanvas, 0, 0);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = "#2f3542";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        drawClipPath(ctx);
        ctx.stroke();
        ctx.restore();

        return offscreen.toDataURL();
      };

      // Foreground legs -> left
      layers.left = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(150, 345, 22, 32, 0, 0, Math.PI * 2);
        ctx.ellipse(305, 345, 22, 32, 0, 0, Math.PI * 2);
      });

      // Background legs -> right
      layers.right = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        ctx.beginPath();
        ctx.ellipse(175, 345, 18, 30, 0, 0, Math.PI * 2);
        ctx.ellipse(280, 345, 18, 30, 0, 0, Math.PI * 2);
      });

      // Body (neck, head, snout, ears, tail) -> body
      layers.body = createClippedSegment(sourceCanvas.width, sourceCanvas.height, (ctx) => {
        // Tail
        ctx.beginPath();
        ctx.arc(105, 250, 12, 0, Math.PI * 2);
        // Torso
        ctx.ellipse(220, 260, 110, 70, 0, 0, Math.PI * 2);
        // Round Head
        ctx.arc(330, 190, 52, 0, Math.PI * 2);
        // Snout
        ctx.arc(355, 205, 16, 0, Math.PI * 2);
        // Ears
        ctx.arc(295, 150, 18, 0, Math.PI * 2);
        ctx.moveTo(378, 150);
        ctx.arc(360, 150, 18, 0, Math.PI * 2);
      });

      return layers;
    }
  }
};

// Wing Pattern Registry inside the stencils
const PATTERN_REGISTRY = {
  veins: {
    name: "Classic Veins",
    draw: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      
      // Left Wing Veins
      ctx.beginPath();
      ctx.moveTo(245, 200); ctx.quadraticCurveTo(180, 160, 120, 150);
      ctx.moveTo(245, 220); ctx.quadraticCurveTo(160, 220, 110, 230);
      ctx.moveTo(245, 240); ctx.quadraticCurveTo(180, 280, 130, 310);
      ctx.moveTo(245, 280); ctx.quadraticCurveTo(180, 320, 180, 360);
      
      // Right Wing Veins
      ctx.moveTo(255, 200); ctx.quadraticCurveTo(320, 160, 380, 150);
      ctx.moveTo(255, 220); ctx.quadraticCurveTo(340, 220, 390, 230);
      ctx.moveTo(255, 240); ctx.quadraticCurveTo(320, 280, 370, 310);
      ctx.moveTo(255, 280); ctx.quadraticCurveTo(320, 320, 320, 360);
      ctx.stroke();
      ctx.restore();
    }
  },
  dots: {
    name: "Polka Dots",
    draw: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 5;
      
      const drawSymCircle = (x, y, r) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(500 - x, y, r, 0, Math.PI * 2);
        ctx.stroke();
      };
      
      drawSymCircle(150, 160, 20);
      drawSymCircle(180, 240, 15);
      drawSymCircle(140, 280, 25);
      drawSymCircle(190, 320, 10);
      ctx.restore();
    }
  },
  stars: {
    name: "Magic Stars",
    draw: (ctx) => {
      ctx.save();
      ctx.strokeStyle = "#2f3542";
      ctx.lineWidth = 5;
      
      const drawSymStar = (cx, cy, spikes, outerRadius, innerRadius) => {
        const drawStar = (x, y) => {
          let rot = Math.PI / 2 * 3;
          let step = Math.PI / spikes;
          ctx.beginPath();
          ctx.moveTo(x, y - outerRadius);
          for (let i = 0; i < spikes; i++) {
            let sx = x + Math.cos(rot) * outerRadius;
            let sy = y + Math.sin(rot) * outerRadius;
            ctx.lineTo(sx, sy);
            rot += step;

            sx = x + Math.cos(rot) * innerRadius;
            sy = y + Math.sin(rot) * innerRadius;
            ctx.lineTo(sx, sy);
            rot += step;
          }
          ctx.lineTo(x, y - outerRadius);
          ctx.closePath();
          ctx.stroke();
        };

        drawStar(cx, cy);
        drawStar(500 - cx, cy);
      };

      drawSymStar(160, 170, 5, 20, 10);
      drawSymStar(140, 260, 4, 15, 7);
      drawSymStar(200, 220, 5, 12, 6);
      drawSymStar(170, 310, 5, 18, 9);
      ctx.restore();
    }
  }
};

// Application State
const state = {
  currentStage: "onboarding-stage",
  selectedAnimal: "butterfly",
  selectedPattern: "veins",
  currentColor: "#ff6b81",
  currentBrushSize: 8,
  isDrawing: false,
  undoStack: [],
  gardenActive: false,
  timer: 60,
  timerInterval: null,
  butterflyPos: { x: 300, y: 200, targetX: 300, targetY: 200, angle: 0 },
  flowers: []
};

// Palettes for Kids
const COLOR_PALETTE = [
  "#ff6b81", "#ff4757", "#ff7f50", "#ffa502", "#ffd2fc",
  "#2ed573", "#1e90ff", "#70a1ff", "#5352ed", "#9b59b6",
  "#eccc68", "#f1f2f6", "#2f3542", "#747d8c", "#a4b0be"
];

// DOM Elements
const stages = {
  "onboarding-stage": document.getElementById("onboarding-stage"),
  "paint-stage": document.getElementById("paint-stage"),
  "garden-stage": document.getElementById("garden-stage"),
  "celebration-stage": document.getElementById("celebration-stage")
};

const paintCanvas = document.getElementById("paint-canvas");
const paintCtx = paintCanvas.getContext("2d");
const colorPaletteContainer = document.getElementById("color-palette");
const brushSizesContainer = document.getElementById("brush-sizes");
const gardenBackground = document.getElementById("garden-background");
const gardenBgCtx = gardenBackground.getContext("2d");
const gardenAnimationLayer = document.getElementById("garden-animation-layer");
const timerCountdown = document.getElementById("timer-countdown");

// Initialize application
function init() {
  setupEventListeners();
  buildColorPalette();
  resizeGardenBackground();
}

// Navigate to a stage
function showStage(stageId) {
  Object.values(stages).forEach(stage => stage.classList.remove("active"));
  stages[stageId].classList.add("active");
  state.currentStage = stageId;

  if (stageId === "paint-stage") {
    resetPaintCanvas();
  } else if (stageId === "garden-stage") {
    startGardenScene();
  } else {
    stopGardenScene();
  }
}

// Generate colors UI
function buildColorPalette() {
  colorPaletteContainer.innerHTML = "";
  COLOR_PALETTE.forEach(color => {
    const swatch = document.createElement("div");
    swatch.className = "color-swatch";
    if (color === state.currentColor) swatch.classList.add("active");
    swatch.style.backgroundColor = color;
    swatch.addEventListener("click", () => {
      document.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");
      state.currentColor = color;
    });
    colorPaletteContainer.appendChild(swatch);
  });
}

// Reset Paint Canvas
function resetPaintCanvas() {
  paintCtx.clearRect(0, 0, paintCanvas.width, paintCanvas.height);
  // Fill background with light gray/white for easy drawing
  paintCtx.fillStyle = "#ffffff";
  paintCtx.fillRect(0, 0, paintCanvas.width, paintCanvas.height);
  
  // Render stencil overlay
  ANIMAL_REGISTRY[state.selectedAnimal].drawStencil(paintCtx);
  
  // Render wing coloring patterns
  PATTERN_REGISTRY[state.selectedPattern].draw(paintCtx);
  
  state.undoStack = [paintCanvas.toDataURL()];
}

// Undo brush stroke
function undoStroke() {
  if (state.undoStack.length > 1) {
    state.undoStack.pop(); // Remove current state
    const prevState = state.undoStack[state.undoStack.length - 1];
    const img = new Image();
    img.onload = () => {
      paintCtx.clearRect(0, 0, paintCanvas.width, paintCanvas.height);
      paintCtx.drawImage(img, 0, 0);
    };
    img.src = prevState;
  }
}

// Setup standard and drawing event listeners
function setupEventListeners() {
  // Onboarding Stage - Animal shape selector selection
  const animalCards = document.querySelectorAll(".animal-grid:not(#pattern-grid) .animal-card");
  animalCards.forEach(card => {
    card.addEventListener("click", () => {
      // Ignore if disabled
      if (card.classList.contains("disabled")) return;
      
      // Update selected template visual styling
      animalCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      
      // Set chosen animal stencil state
      state.selectedAnimal = card.dataset.animal;
    });
  });

  // Onboarding Stage - Wing pattern selector selection
  const patternCards = document.querySelectorAll("#pattern-grid .animal-card");
  patternCards.forEach(card => {
    card.addEventListener("click", () => {
      // Update selected pattern visual styling
      patternCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      
      // Set chosen wing pattern state
      state.selectedPattern = card.dataset.pattern;
    });
  });

  document.getElementById("start-paint-btn").addEventListener("click", () => {
    showStage("paint-stage");
  });

  // Brush sizing UI
  brushSizesContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".brush-btn");
    if (!btn) return;
    document.querySelectorAll(".brush-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.currentBrushSize = parseInt(btn.dataset.size);
  });

  // Canvas drawing handlers (mouse & touch)
  const getCoordinates = (e) => {
    const rect = paintCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * paintCanvas.width,
      y: ((clientY - rect.top) / rect.height) * paintCanvas.height
    };
  };

  const startDraw = (e) => {
    state.isDrawing = true;
    const coords = getCoordinates(e);
    paintCtx.beginPath();
    paintCtx.moveTo(coords.x, coords.y);
    paintCtx.strokeStyle = state.currentColor;
    paintCtx.lineWidth = state.currentBrushSize;
    paintCtx.lineCap = "round";
    paintCtx.lineJoin = "round";
  };

  const draw = (e) => {
    if (!state.isDrawing) return;
    const coords = getCoordinates(e);
    paintCtx.lineTo(coords.x, coords.y);
    paintCtx.stroke();
  };

  const stopDraw = () => {
    if (state.isDrawing) {
      state.isDrawing = false;
      // Re-draw stencil and pattern details on top so drawing lines are cleanly masked inside borders
      ANIMAL_REGISTRY[state.selectedAnimal].drawStencil(paintCtx);
      PATTERN_REGISTRY[state.selectedPattern].draw(paintCtx);
      // Save state for undo
      state.undoStack.push(paintCanvas.toDataURL());
    }
  };

  paintCanvas.addEventListener("mousedown", startDraw);
  paintCanvas.addEventListener("mousemove", draw);
  window.addEventListener("mouseup", stopDraw);

  paintCanvas.addEventListener("touchstart", (e) => { e.preventDefault(); startDraw(e); });
  paintCanvas.addEventListener("touchmove", (e) => { e.preventDefault(); draw(e); });
  paintCanvas.addEventListener("touchend", stopDraw);

  // Drawing Toolbar Actions
  document.getElementById("btn-undo").addEventListener("click", undoStroke);
  document.getElementById("btn-clear").addEventListener("click", resetPaintCanvas);
  
  // Transition to Garden
  document.getElementById("btn-animate").addEventListener("click", () => {
    showStage("garden-stage");
  });

  // Garden Stage Actions
  document.getElementById("btn-reset-garden").addEventListener("click", () => {
    showStage("paint-stage");
  });

  document.getElementById("btn-restart").addEventListener("click", () => {
    showStage("onboarding-stage");
  });

  window.addEventListener("resize", () => {
    resizeGardenBackground();
    if (state.gardenActive) drawGardenStaticElements();
  });
}

function resizeGardenBackground() {
  gardenBackground.width = gardenBackground.parentElement.clientWidth;
  gardenBackground.height = 600;
}

// Generate scenic garden background static flowers/decorations
function drawGardenStaticElements() {
  gardenBgCtx.clearRect(0, 0, gardenBackground.width, gardenBackground.height);
  
  // 1. Draw the green hill/grass bed at the bottom
  const hillHeight = 180;
  const hillGrd = gardenBgCtx.createLinearGradient(0, gardenBackground.height - hillHeight, 0, gardenBackground.height);
  hillGrd.addColorStop(0, "#2ed573");
  hillGrd.addColorStop(1, "#26af5f");
  
  gardenBgCtx.save();
  gardenBgCtx.fillStyle = hillGrd;
  gardenBgCtx.beginPath();
  gardenBgCtx.moveTo(0, gardenBackground.height);
  // Curved hill top
  gardenBgCtx.quadraticCurveTo(gardenBackground.width / 2, gardenBackground.height - hillHeight - 30, gardenBackground.width, gardenBackground.height - hillHeight);
  gardenBgCtx.lineTo(gardenBackground.width, gardenBackground.height);
  gardenBgCtx.closePath();
  gardenBgCtx.fill();
  gardenBgCtx.restore();

  // 2. Draw Clouds
  gardenBgCtx.fillStyle = "rgba(255, 255, 255, 0.45)";
  const drawCloud = (x, y, scale) => {
    gardenBgCtx.beginPath();
    gardenBgCtx.arc(x, y, 30 * scale, 0, Math.PI * 2);
    gardenBgCtx.arc(x + 40 * scale, y - 10 * scale, 40 * scale, 0, Math.PI * 2);
    gardenBgCtx.arc(x + 80 * scale, y, 30 * scale, 0, Math.PI * 2);
    gardenBgCtx.closePath();
    gardenBgCtx.fill();
  };
  drawCloud(150, 100, 1.2);
  drawCloud(600, 80, 0.9);

  // Generate dynamic flower positions to hover around if not present
  if (state.flowers.length === 0) {
    const totalFlowers = 4;
    for (let i = 0; i < totalFlowers; i++) {
      const step = gardenBackground.width / (totalFlowers + 1);
      state.flowers.push({
        x: step * (i + 1) + (Math.random() - 0.5) * 40,
        y: 400 + Math.random() * 30, // Slightly higher to stand prominently on the hill
        color: ["#ff6b81", "#ffa502", "#ffd2fc", "#9b59b6"][i % 4],
        scale: 0.85 + Math.random() * 0.3
      });
    }
  }

  // Draw flowers on background canvas
  state.flowers.forEach(flower => {
    gardenBgCtx.save();
    gardenBgCtx.translate(flower.x, flower.y);
    const scale = flower.scale;

    // Stem (sinks into the hill)
    gardenBgCtx.strokeStyle = "#2ed573";
    gardenBgCtx.lineWidth = 6 * scale;
    gardenBgCtx.beginPath();
    gardenBgCtx.moveTo(0, 0);
    gardenBgCtx.quadraticCurveTo(-10, 80, -5, 200);
    gardenBgCtx.stroke();

    // Leaves
    gardenBgCtx.fillStyle = "#26af5f";
    gardenBgCtx.beginPath();
    gardenBgCtx.ellipse(-10, 70, 10 * scale, 20 * scale, Math.PI/4, 0, Math.PI*2);
    gardenBgCtx.fill();

    // Flower Petals
    gardenBgCtx.fillStyle = flower.color;
    for (let i = 0; i < 5; i++) {
      gardenBgCtx.beginPath();
      gardenBgCtx.arc(Math.cos(i * (Math.PI * 2 / 5)) * 25 * scale, Math.sin(i * (Math.PI * 2 / 5)) * 25 * scale, 20 * scale, 0, Math.PI * 2);
      gardenBgCtx.fill();
    }

    // Flower Center
    gardenBgCtx.fillStyle = "#ffd200";
    gardenBgCtx.beginPath();
    gardenBgCtx.arc(0, 0, 15 * scale, 0, Math.PI * 2);
    gardenBgCtx.fill();

    gardenBgCtx.restore();
  });
}

// Start active garden scene simulation
function startGardenScene() {
  state.gardenActive = true;
  state.timer = 60;
  timerCountdown.textContent = state.timer;
  
  // Correctly scale canvas to match visible parent element
  resizeGardenBackground();
  
  // Reset flowers array to generate fresh layout matching correct width
  state.flowers = [];
  drawGardenStaticElements();

  // Extract custom segments of user coloring
  const layers = ANIMAL_REGISTRY[state.selectedAnimal].extractLayers(paintCanvas);
  const animType = ANIMAL_REGISTRY[state.selectedAnimal].animationType;

  // Clear previous animations & build the DOM node
  gardenAnimationLayer.innerHTML = "";
  
  const playerEl = document.createElement("div");
  playerEl.id = "animated-player";

  if (animType === "walking") {
    // 2D depth ordering for walker: back legs, body, front legs
    playerEl.className = "animated-walker";

    const backLegs = document.createElement("div");
    backLegs.className = "walker-leg back";
    backLegs.style.backgroundImage = `url(${layers.right})`;

    const body = document.createElement("div");
    body.className = "walker-body";
    body.style.backgroundImage = `url(${layers.body})`;

    const frontLegs = document.createElement("div");
    frontLegs.className = "walker-leg front";
    frontLegs.style.backgroundImage = `url(${layers.left})`;

    playerEl.appendChild(backLegs);
    playerEl.appendChild(body);
    playerEl.appendChild(frontLegs);
  } else {
    // Flying animal (Butterfly)
    playerEl.className = "animated-butterfly";

    const leftWing = document.createElement("div");
    leftWing.className = "butterfly-wing left";
    leftWing.style.backgroundImage = `url(${layers.left})`;
    
    const rightWing = document.createElement("div");
    rightWing.className = "butterfly-wing right";
    rightWing.style.backgroundImage = `url(${layers.right})`;

    const body = document.createElement("div");
    body.className = "butterfly-body";
    body.style.backgroundImage = `url(${layers.body})`;

    playerEl.appendChild(leftWing);
    playerEl.appendChild(rightWing);
    playerEl.appendChild(body);
  }
  
  gardenAnimationLayer.appendChild(playerEl);

  // Position starting point
  const isWalking = animType === "walking";
  state.butterflyPos = {
    x: isWalking ? -150 : gardenBackground.width / 2,
    y: isWalking ? 385 : 150,
    targetX: isWalking ? 150 : gardenBackground.width / 2,
    targetY: isWalking ? 385 : 150,
    angle: 0,
    currentFlowerIndex: 0,
    hoverTimer: isWalking ? 120 : 0
  };

  // Run loops
  state.timerInterval = setInterval(() => {
    state.timer--;
    timerCountdown.textContent = state.timer;
    if (state.timer <= 0) {
      clearInterval(state.timerInterval);
      showStage("celebration-stage");
    }
  }, 1000);

  requestAnimationFrame(updateGardenAnimation);
}

// Stop garden simulation loops
function stopGardenScene() {
  state.gardenActive = false;
  clearInterval(state.timerInterval);
  gardenAnimationLayer.innerHTML = "";
}

// Render loop for butterfly and walker movements
function updateGardenAnimation() {
  if (!state.gardenActive) return;

  const player = document.getElementById("animated-player");
  if (!player) return;

  const pos = state.butterflyPos;
  const isWalking = ANIMAL_REGISTRY[state.selectedAnimal].animationType === "walking";

  if (isWalking) {
    // 1. Walking ground-level movement logic
    if (state.timer > 5) {
      if (pos.hoverTimer <= 0) {
        // Pick a flower to walk to
        const flowerIndex = Math.floor(Math.random() * state.flowers.length);
        const flower = state.flowers[flowerIndex];
        pos.targetX = flower.x;
        pos.hoverTimer = 180 + Math.random() * 120; // Stay near flower for 3-5 seconds
      } else {
        pos.hoverTimer--;
      }
    } else {
      // Walk completely off screen to the right
      pos.targetX = gardenBackground.width + 180;
    }

    // Follow the grass hill curve precisely
    const groundY = 420 - Math.sin((pos.x / gardenBackground.width) * Math.PI) * 30;
    pos.targetY = groundY - 105; // Offset for walker coordinate height
  } else {
    // 2. Flying aerial movement logic (Butterfly)
    if (state.timer > 5) {
      if (pos.hoverTimer <= 0) {
        if (Math.random() < 0.6) {
          const flowerIndex = Math.floor(Math.random() * state.flowers.length);
          const flower = state.flowers[flowerIndex];
          pos.targetX = flower.x;
          pos.targetY = flower.y - 60;
          pos.hoverTimer = 180 + Math.random() * 120;
        } else {
          pos.targetX = 100 + Math.random() * (gardenBackground.width - 200);
          pos.targetY = 100 + Math.random() * 150;
          pos.hoverTimer = 60 + Math.random() * 60;
        }
      } else {
        pos.hoverTimer--;
        pos.targetY += Math.sin(Date.now() / 200) * 0.4;
        pos.targetX += Math.cos(Date.now() / 300) * 0.4;
      }
    } else {
      pos.targetX = gardenBackground.width + 200;
      pos.targetY = -150;
    }
  }

  // Smooth interpolation (easing)
  const dx = pos.targetX - pos.x;
  const dy = pos.targetY - pos.y;
  pos.x += dx * (isWalking ? 0.015 : 0.03); // Walkers travel slightly slower
  pos.y += dy * 0.03;

  // Face the correct direction based on movement horizontal delta (for walkers)
  let facingScaleX = 1;
  if (isWalking) {
    if (dx < -2) {
      facingScaleX = -1; // Flipping to face/walk left
    } else if (dx > 2) {
      facingScaleX = 1; // Flipping to face/walk right
    }
  }

  // Calculate tilt angle (only for flyers, walkers stay upright!)
  const speedX = dx * 0.03;
  const targetAngle = isWalking ? 0 : speedX * 1.5;
  pos.angle += (targetAngle - pos.angle) * 0.1;

  // Flapping/Walking animation speed calculations
  const movementSpeed = Math.abs(dx);
  if (!isWalking) {
    const leftWingEl = player.querySelector(".butterfly-wing.left");
    const rightWingEl = player.querySelector(".butterfly-wing.right");
    if (leftWingEl && rightWingEl) {
      let flapDuration = "0.2s";
      if (movementSpeed > 100) {
        flapDuration = "0.08s";
      } else if (movementSpeed < 10) {
        flapDuration = "0.3s";
      }
      leftWingEl.style.animationDuration = flapDuration;
      rightWingEl.style.animationDuration = flapDuration;
    }
  } else {
    // Dynamically adjust leg swinging speed for walkers
    const frontLeg = player.querySelector(".walker-leg.front");
    const backLeg = player.querySelector(".walker-leg.back");
    const walkerBody = player.querySelector(".walker-body");
    
    let walkDuration = "0s"; // Stationary
    if (movementSpeed > 15) {
      walkDuration = "0.35s"; // Fast walking
    } else if (movementSpeed > 2) {
      walkDuration = "0.7s"; // Slow crawl
    }
    
    if (frontLeg && backLeg && walkerBody) {
      frontLeg.style.animationDuration = walkDuration;
      backLeg.style.animationDuration = walkDuration;
      walkerBody.style.animationDuration = walkDuration;
      
      // If stationary, pause walking cycles
      if (walkDuration === "0s") {
        frontLeg.style.animationPlayState = "paused";
        backLeg.style.animationPlayState = "paused";
        walkerBody.style.animationPlayState = "paused";
      } else {
        frontLeg.style.animationPlayState = "running";
        backLeg.style.animationPlayState = "running";
        walkerBody.style.animationPlayState = "running";
      }
    }
  }

  // Calculate scaling for 3D perspective depth
  let depthScaleX = 0.7;
  let depthScaleY = 0.7;
  if (isWalking) {
    // Foreground walking is slightly larger and flips horizontally based on direction
    const sizeScale = 1.05 + Math.sin(Date.now() / 1500) * 0.08;
    depthScaleX = sizeScale * facingScaleX;
    depthScaleY = sizeScale;
  } else {
    const sizeScale = 0.65 + Math.sin(Date.now() / 1200) * 0.25;
    depthScaleX = sizeScale;
    depthScaleY = sizeScale;
  }

  // Apply transformations (uses a 70px offset anchor point to account for 140px width element)
  player.style.transform = `translate3d(${pos.x - 70}px, ${pos.y - 70}px, 0px) rotate(${pos.angle}deg) scale(${depthScaleX}, ${depthScaleY})`;

  requestAnimationFrame(updateGardenAnimation);
}

// Run the application
window.addEventListener("DOMContentLoaded", init);
