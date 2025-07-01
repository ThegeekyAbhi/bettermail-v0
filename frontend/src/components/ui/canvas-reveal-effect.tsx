"use client";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";



export const CanvasRevealEffect = ({
  animationSpeed = 0.4,
  opacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  colors = [[0, 255, 255]],
  containerClassName,
  dotSize,
  showGradient = true,
}: {
  /**
   * 0.1 - slower
   * 1.0 - faster
   */
  animationSpeed?: number;
  opacities?: number[];
  colors?: number[][];
  containerClassName?: string;
  dotSize?: number;
  showGradient?: boolean;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const dots: Array<{
      x: number;
      y: number;
      opacity: number;
      color: number[];
      baseOpacity: number;
    }> = [];

    // Create dot grid
    const spacing = dotSize ? dotSize * 8 : 24;
    for (let x = 0; x < canvas.offsetWidth; x += spacing) {
      for (let y = 0; y < canvas.offsetHeight; y += spacing) {
        dots.push({
          x,
          y,
          opacity: 0,
          color: colors[Math.floor(Math.random() * colors.length)],
          baseOpacity: opacities[Math.floor(Math.random() * opacities.length)],
        });
      }
    }

    let startTime = Date.now();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      const elapsed = (Date.now() - startTime) / 1000;

      dots.forEach((dot) => {
        const delay = (dot.x + dot.y) / 1000;
        const progress = Math.max(0, elapsed * animationSpeed - delay);

        if (progress > 0) {
          dot.opacity = Math.min(dot.baseOpacity, progress);

          ctx.fillStyle = `rgba(${dot.color[0]}, ${dot.color[1]}, ${dot.color[2]}, ${dot.opacity})`;
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dotSize || 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [animationSpeed, colors, dotSize, opacities]);

  return (
    <div className={cn("h-full relative bg-white w-full", containerClassName)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'transparent' }}
      />
      {showGradient && (
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-[84%]" />
      )}
    </div>
  );
};


