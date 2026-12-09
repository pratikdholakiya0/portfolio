import { useEffect, useRef } from 'react';

const CHARACTERS = '.:-=+*#%@';

const Cat = ({
  image,
  src,
  colorMode = 'original',
  gaps,
  gap,
  radius = 90,
  force = 40,
  reassembleKey = 0,
}) => {
  const canvasRef = useRef(null);

  const spacing = gaps ?? gap ?? 5;
  const imageSrc = image ?? src ?? '/cat.jpg';

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const particles = [];

    let animationId;
    let disposed = false;
    let width = 0;
    let height = 0;

    const mouse = {
      x: -1000,
      y: -1000,
    };

    const img = new Image();

    const getColor = (r, g, b, brightness) => {
      switch (colorMode) {
        case 'terminal':
        case 'emerald':
          return `rgb(16, ${Math.round(90 + brightness * 165)}, 100)`;

        case 'amber':
          return `rgb(255, ${Math.round(70 + brightness * 120)}, 20)`;

        case 'original':
        default:
          return `rgb(${r}, ${g}, ${b})`;
      }
    };

    const createParticles = () => {
      if (disposed || !img.complete || !img.naturalWidth) return;

      width = canvas.clientWidth;
      height = canvas.clientHeight;

      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;

      const scale = Math.min(
        (width * 0.95) / img.width,
        (height * 0.95) / img.height
      );

      const imageWidth = Math.max(1, Math.floor(img.width * scale));
      const imageHeight = Math.max(1, Math.floor(img.height * scale));

      const offsetX = (width - imageWidth) / 2;
      const offsetY = (height - imageHeight) / 2;

      const tempCanvas = document.createElement('canvas');

      tempCanvas.width = imageWidth;
      tempCanvas.height = imageHeight;

      const tempCtx = tempCanvas.getContext('2d');

      tempCtx.drawImage(img, 0, 0, imageWidth, imageHeight);

      const pixels = tempCtx.getImageData(
        0,
        0,
        imageWidth,
        imageHeight
      ).data;

      for (let y = 0; y < imageHeight; y += spacing) {
        for (let x = 0; x < imageWidth; x += spacing) {
          const index = (y * imageWidth + x) * 4;

          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const a = pixels[index + 3];

          const brightness =
            (r * 0.299 + g * 0.587 + b * 0.114) / 255;

          if (a < 100 || brightness < 0.06) continue;

          const charIndex = Math.floor(
            brightness * (CHARACTERS.length - 1)
          );

          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            targetX: x + offsetX,
            targetY: y + offsetY,
            vx: 0,
            vy: 0,
            char: CHARACTERS[charIndex],
            color: getColor(r, g, b, brightness),
          });
        }
      }
    };

    const render = () => {
      if (disposed) return;

      ctx.clearRect(0, 0, width, height);

      ctx.font = `${spacing + 1}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const particle of particles) {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.hypot(dx, dy);

        if (distance < radius && distance > 0) {
          const strength = (1 - distance / radius) * force;

          particle.vx += (dx / distance) * strength * 0.12;
          particle.vy += (dy / distance) * strength * 0.12;
        }

        particle.vx += (particle.targetX - particle.x) * 0.035;
        particle.vy += (particle.targetY - particle.y) * 0.035;

        particle.vx *= 0.82;
        particle.vy *= 0.82;

        particle.x += particle.vx;
        particle.y += particle.vy;

        ctx.fillStyle = particle.color;

        ctx.fillText(
          particle.char,
          particle.x,
          particle.y
        );
      }

      animationId = requestAnimationFrame(render);
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      mouse.x = (e.clientX - rect.left) * (width / rect.width);
      mouse.y = (e.clientY - rect.top) * (height / rect.height);
    };

    const handlePointerLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    img.onload = createParticles;
    img.src = imageSrc;

    if (img.complete && img.naturalWidth) {
      createParticles();
    }

    const resizeObserver = new ResizeObserver(createParticles);

    resizeObserver.observe(canvas);

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointercancel', handlePointerLeave);

    animationId = requestAnimationFrame(render);

    return () => {
      disposed = true;

      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();

      img.onload = null;

      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointercancel', handlePointerLeave);
    };
  }, [colorMode, spacing, reassembleKey, imageSrc, radius, force]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full"
      aria-label="Interactive ASCII cat animation"
    />
  );
};

export default Cat;