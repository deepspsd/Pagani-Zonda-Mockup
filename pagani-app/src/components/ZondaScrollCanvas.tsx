"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MotionValue, useTransform, useMotionValueEvent } from "framer-motion";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames?: number;
    framePrefix?: string;
}

export function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames = 40,
    framePrefix = "/frames/ezgif-frame-",
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);
    const currentFrameRef = useRef(0);
    const animationFrameRef = useRef<number | null>(null);

    // Transform scroll progress to frame index
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

    // Preload all images
    useEffect(() => {
        const loadImages = async () => {
            const imagePromises: Promise<HTMLImageElement>[] = [];

            for (let i = 1; i <= totalFrames; i++) {
                const promise = new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    const frameNumber = i.toString().padStart(3, "0");
                    img.src = `${framePrefix}${frameNumber}.jpg`;

                    img.onload = () => {
                        setLoadProgress((prev) => prev + (1 / totalFrames) * 100);
                        resolve(img);
                    };
                    img.onerror = reject;
                });
                imagePromises.push(promise);
            }

            try {
                const loadedImages = await Promise.all(imagePromises);
                setImages(loadedImages);
                setIsLoading(false);
            } catch (error) {
                console.error("Failed to load images:", error);
            }
        };

        loadImages();
    }, [totalFrames, framePrefix]);

    // Draw image to canvas with proper scaling
    const drawImage = useCallback(
        (frameIdx: number) => {
            const canvas = canvasRef.current;
            const container = containerRef.current;
            if (!canvas || !container || images.length === 0) return;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";

            const img = images[Math.min(frameIdx, images.length - 1)];
            if (!img) return;

            // Get device pixel ratio for sharp rendering on Retina/4K displays
            const dpr = window.devicePixelRatio || 1;

            // Get container dimensions
            const rect = container.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;

            // Set canvas size accounting for device pixel ratio
            if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
                canvas.width = width * dpr;
                canvas.height = height * dpr;
                canvas.style.width = `${width}px`;
                canvas.style.height = `${height}px`;
                ctx.scale(dpr, dpr);
            }

            // Clear canvas
            ctx.clearRect(0, 0, width, height);

            // Calculate object-fit: contain dimensions
            const imgAspect = img.width / img.height;
            const containerAspect = width / height;

            let drawWidth: number;
            let drawHeight: number;
            let offsetX: number;
            let offsetY: number;

            if (imgAspect > containerAspect) {
                // Image is wider than container
                drawWidth = width;
                drawHeight = width / imgAspect;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            } else {
                // Image is taller than container
                drawHeight = height;
                drawWidth = height * imgAspect;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            }

            // Draw the image
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        },
        [images]
    );

    // Handle scroll updates
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const newFrame = Math.round(latest);
        if (newFrame !== currentFrameRef.current && images.length > 0) {
            currentFrameRef.current = newFrame;

            // Use requestAnimationFrame for smooth rendering
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            animationFrameRef.current = requestAnimationFrame(() => {
                drawImage(newFrame);
            });
        }
    });

    // Initial draw and resize handling
    useEffect(() => {
        if (images.length > 0) {
            drawImage(currentFrameRef.current);
        }

        const handleResize = () => {
            if (images.length > 0) {
                // Reset canvas scaling
                const canvas = canvasRef.current;
                const ctx = canvas?.getContext("2d");
                if (ctx) {
                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                }
                drawImage(currentFrameRef.current);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [images, drawImage]);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full">
            {/* Loading State */}
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-pagani-black z-10">
                    <div className="relative mb-8">
                        {/* Outer Ring */}
                        <div className="w-24 h-24 rounded-full border border-pagani-gold/30" />

                        {/* Progress Ring */}
                        <svg
                            className="absolute inset-0 w-24 h-24 transform -rotate-90"
                            viewBox="0 0 100 100"
                        >
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="rgba(212, 175, 55, 0.1)"
                                strokeWidth="2"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="url(#goldGradient)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeDasharray={`${loadProgress * 2.83} 283`}
                                className="transition-all duration-300"
                            />
                            <defs>
                                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#D4AF37" />
                                    <stop offset="100%" stopColor="#FFD700" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {/* Percentage */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="font-heading text-2xl text-pagani-gold">
                                {Math.round(loadProgress)}
                            </span>
                        </div>
                    </div>

                    <p className="font-heading text-xs tracking-[0.4em] text-white/50 uppercase">
                        Loading Experience
                    </p>
                </div>
            )}

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ width: '100%', height: '100%' }}
            />

            {/* Subtle Vignette Overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 40%, rgba(26, 26, 26, 0.4) 100%)",
                }}
            />
        </div>
    );
}
