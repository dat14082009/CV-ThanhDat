/**
 * ============================================================
 * KINETIC TECH CANVAS CONTROLLER
 * Aesthetic: Subtle 1px grid coordinate nodes reacting to cursor
 * ============================================================
 */

export class CanvasManager {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.mouse = { x: -1000, y: -1000, radius: 120 };
    this.animationFrameId = null;
    this.gridSpacing = 64;
  }

  init() {
    if (!this.canvas) return;
    this.resize();
    this.createNodes();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  createNodes() {
    this.nodes = [];
    for (let x = 0; x < this.width; x += this.gridSpacing) {
      for (let y = 0; y < this.height; y += this.gridSpacing) {
        this.nodes.push({
          baseX: x,
          baseY: y,
          x: x,
          y: y,
          vx: 0,
          vy: 0
        });
      }
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createNodes();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    const mouseX = this.mouse.x;
    const mouseY = this.mouse.y;
    const radius = this.mouse.radius;

    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      const dx = mouseX - node.baseX;
      const dy = mouseY - node.baseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        const force = (radius - dist) / radius;
        const angle = Math.atan2(dy, dx);
        node.x = node.baseX - Math.cos(angle) * force * 14;
        node.y = node.baseY - Math.sin(angle) * force * 14;
      } else {
        node.x += (node.baseX - node.x) * 0.1;
        node.y += (node.baseY - node.y) * 0.1;
      }

      // Draw subtle technical grid points
      this.ctx.fillStyle = dist < radius ? 'rgba(0, 68, 255, 0.45)' : 'rgba(205, 209, 216, 0.35)';
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, dist < radius ? 2 : 1, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}

// ------------------------------------------------------------
// Owner: Võ Thanh Đạt
// Author: Claude (Anthropic)
// ------------------------------------------------------------
