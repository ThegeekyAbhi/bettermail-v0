"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const SparklesCore = (props: {
    id?: string;
    className?: string;
    background?: string;
    particleColor?: string;
    minSize?: number;
    maxSize?: number;
    particleDensity?: number;
    speed?: number;
}) => {
    const {
        id = "tsparticles",
        className,
        background = "transparent",
        minSize = 0.4,
        maxSize = 1,
        particleDensity = 1200,
        particleColor = "#FFFFFF",
    } = props;
    const [sparkles, setSparkles] = useState<any[]>([]);
    const [canvasSize, setCanvasSize] = useState<{ w: number; h: number } | null>(
        null
    );

    useEffect(() => {
        const canvas = document.getElementById(id) as HTMLCanvasElement;
        const context = canvas.getContext("2d");
        if (!context) return;

        const setCanvasDimensions = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            setCanvasSize({ w, h });
            canvas.width = w;
            canvas.height = h;
        };

        setCanvasDimensions();
        window.addEventListener("resize", setCanvasDimensions);

        const initSparkles = () => {
            const newSparkles = [];
            for (let i = 0; i < particleDensity; i++) {
                newSparkles.push(createSparkle(canvasSize || { w: 0, h: 0 }));
            }
            setSparkles(newSparkles);
        };

        initSparkles();

        const animate = () => {
            context.clearRect(0, 0, canvas.width, canvas.height);
            for (const sparkle of sparkles) {
                sparkle.x += sparkle.vx;
                sparkle.y += sparkle.vy;

                if (sparkle.x < 0 || sparkle.x > canvas.width) sparkle.vx *= -1;
                if (sparkle.y < 0 || sparkle.y > canvas.height) sparkle.vy *= -1;

                context.beginPath();
                context.arc(sparkle.x, sparkle.y, sparkle.radius, 0, Math.PI * 2);
                context.fillStyle = particleColor;
                context.globalAlpha = sparkle.alpha;
                context.fill();
            }
            requestAnimationFrame(animate);
        };

        const animationFrame = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("resize", setCanvasDimensions);
            cancelAnimationFrame(animationFrame);
        };
    }, [id, particleDensity, particleColor, minSize, maxSize, canvasSize]);

    const createSparkle = (size: { w: number; h: number }) => {
        return {
            x: Math.random() * size.w,
            y: Math.random() * size.h,
            vx: Math.random() * 0.4 - 0.2,
            vy: Math.random() * 0.4 - 0.2,
            radius: Math.random() * (maxSize - minSize) + minSize,
            alpha: Math.random() * 0.5 + 0.5,
        };
    };

    return (
        <motion.div
            className={cn("absolute inset-0 -z-10", className)}
            style={{ background }}
        >
            <canvas id={id}></canvas>
        </motion.div>
    );
};
