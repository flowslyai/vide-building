export class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d", { alpha: false });
        this.particles = [];
        this.width = canvas.width;
        this.height = canvas.height;

        // Lower particle count for network effect
        const particleCount = window.innerWidth < 768 ? 60 : 150;

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.5, // Slower, orderly movement
                vy: (Math.random() - 0.5) * 0.5,
                targetX: Math.random() * this.width,
                targetY: Math.random() * this.height,
                size: Math.random() * 2 + 1
            });
        }

        this.animationFrameId = null;
        this.mouseX = this.width / 2;
        this.mouseY = this.height / 2;

        window.addEventListener('mousemove', this.handleMouseMove);
    }

    handleMouseMove = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        this.mouseX = e.clientX - rect.left;
        this.mouseY = e.clientY - rect.top;
    }

    updateSize(width, height) {
        this.width = width;
        this.height = height;
        this.canvas.width = width;
        this.canvas.height = height;
    }

    render = () => {
        // Clear canvas
        this.ctx.fillStyle = "#0E0E11";
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Update and draw particles
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            // Move towards target
            const dxTarget = p.targetX - p.x;
            const dyTarget = p.targetY - p.y;

            if (Math.abs(dxTarget) < 1 && Math.abs(dyTarget) < 1) {
                p.targetX = Math.random() * this.width;
                p.targetY = Math.random() * this.height;
            }

            p.vx = p.vx * 0.99 + (dxTarget * 0.0001);
            p.vy = p.vy * 0.99 + (dyTarget * 0.0001);

            // Max speed cap
            const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            if (speed > 1) {
                p.vx = (p.vx / speed) * 1;
                p.vy = (p.vy / speed) * 1;
            }

            p.x += p.vx;
            p.y += p.vy;

            // Mouse interaction (gentle attraction)
            const dx = this.mouseX - p.x;
            const dy = this.mouseY - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 200) {
                p.vx += (dx / dist) * 0.01;
                p.vy += (dy / dist) * 0.01;
            }

            // Edges bounce
            if (p.x < 0 || p.x > this.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.height) p.vy *= -1;

            // Draw Dot
            this.ctx.fillStyle = "#00D4FF";
            this.ctx.fillRect(p.x, p.y, p.size, p.size);

            // Draw Connections
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const cDx = p.x - p2.x;
                const cDy = p.y - p2.y;
                const cDist = Math.sqrt(cDx * cDx + cDy * cDy);

                if (cDist < 120) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${1 - cDist / 120})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }

        this.animationFrameId = requestAnimationFrame(this.render);
    }

    start() {
        if (!this.animationFrameId) {
            this.render();
        }
    }

    stop() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    destroy() {
        this.stop();
        window.removeEventListener('mousemove', this.handleMouseMove);
    }
}
