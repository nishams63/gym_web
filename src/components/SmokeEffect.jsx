import React, { useEffect, useRef } from 'react';

export const SmokeEffect = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let lastTime = 0;
    const targetFPS = 30; // Cap at 30fps — purely decorative, no need for 60fps
    const frameInterval = 1000 / targetFPS;

    const resize = () => {
      // Use lower resolution canvas for performance (render at 50% then CSS scale up)
      const dpr = Math.min(window.devicePixelRatio, 1);
      const parentW = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      const parentH = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;
      canvas.width = Math.floor(parentW * dpr);
      canvas.height = Math.floor(parentH * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Reduced particle counts for performance
    const fogCount = 14;
    const emberCount = 16;
    const particles = [];

    class FogParticle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 60;
        this.size = Math.random() * 180 + 100;
        this.speedY = -(Math.random() * 0.3 + 0.1);
        this.speedX = (Math.random() - 0.5) * 0.15;
        this.opacity = Math.random() * 0.1 + 0.02;
        this.maxOpacity = this.opacity;
        this.life = 0;
        this.maxLife = Math.random() * 600 + 400;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life++;

        if (this.life < 100) {
          this.opacity = (this.life / 100) * this.maxOpacity;
        } else if (this.life > this.maxLife - 150) {
          this.opacity = ((this.maxLife - this.life) / 150) * this.maxOpacity;
        }

        if (this.life >= this.maxLife || this.y < canvas.height * 0.25) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size
        );
        gradient.addColorStop(0, `rgba(180, 180, 195, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(120, 120, 130, ${this.opacity * 0.4})`);
        gradient.addColorStop(1, 'rgba(5, 5, 5, 0)');
        
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class EmberParticle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 40;
        this.size = Math.random() * 2.5 + 1.2;
        this.speedY = -(Math.random() * 0.7 + 0.25);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.life = 0;
        this.maxLife = Math.random() * 300 + 200;
        this.pulse = Math.random() * Math.PI;
      }

      update() {
        this.x += this.speedX + Math.sin(this.life * 0.03) * 0.25;
        this.y += this.speedY;
        this.life++;
        this.pulse += 0.05;

        if (this.life >= this.maxLife || this.y < 0) {
          this.reset();
        }
      }

      draw() {
        const currentOpacity = (Math.sin(this.pulse) * 0.3 + 0.7) * (1 - this.life / this.maxLife);
        if (currentOpacity <= 0.01) return; // Skip invisible particles
        ctx.beginPath();
        ctx.fillStyle = `rgba(225, 6, 0, ${Math.max(0, currentOpacity)})`;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < fogCount; i++) {
      const p = new FogParticle();
      p.y = Math.random() * canvas.height;
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    for (let i = 0; i < emberCount; i++) {
      const p = new EmberParticle();
      p.y = Math.random() * canvas.height;
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    const render = (timestamp) => {
      animationFrameId = requestAnimationFrame(render);

      // Throttle to target FPS
      const delta = timestamp - lastTime;
      if (delta < frameInterval) return;
      lastTime = timestamp - (delta % frameInterval);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-10 opacity-70"
      style={{ willChange: 'contents' }}
    />
  );
};

export default SmokeEffect;
