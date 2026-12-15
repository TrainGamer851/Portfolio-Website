"use client";

import { useEffect, useRef } from "react";

type Stream = {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  bits: string;
};

const makeBits = (length: number) =>
  Array.from({ length }, () => (Math.random() > 0.5 ? "1" : "0")).join("");

const random = (min: number, max: number) => min + Math.random() * (max - min);

const BinaryRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let fontSize = 23;
    let verticalStreams: Stream[] = [];
    let horizontalStreams: Stream[] = [];
    let frame = 0;
    let previous = 0;
    let accent = "85, 199, 255";

    const readAccent = () => {
      accent =
        window
          .getComputedStyle(document.documentElement)
          .getPropertyValue("--accent-rgb")
          .trim() || "85, 199, 255";
    };

    const setFont = () => {
      context.font = `${fontSize}px "Share Tech Mono", "Cascadia Mono", Consolas, monospace`;
      context.textBaseline = "top";
    };

    const reset = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      fontSize = width < 600 ? 18 : 23;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      setFont();

      // Vertical binary rain: larger, denser streams falling downward.
      const spacing = fontSize * 1.45;
      const streamHeight = fontSize * 10;
      verticalStreams = Array.from(
        { length: Math.ceil(width / spacing) },
        (_, index) => ({
          x: index * spacing + random(0, fontSize * 0.35),
          y: random(-streamHeight, height),
          speed: random(30, 80),
          opacity: random(0.1, 0.24),
          bits: makeBits(8),
        }),
      );

      // Horizontal data streams: exactly 12 random bits moving left to right.
      const laneSpacing = fontSize * 3.2;
      const laneCount = Math.max(1, Math.floor(height / laneSpacing));
      const lanes = Array.from(
        { length: laneCount },
        (_, index) => (index + 0.5) * (height / laneCount),
      );

      // Randomly choose distinct rows to avoid overlapping horizontal streams.
      for (let i = lanes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
      }

      const sequenceWidth = context.measureText("000000000000").width;
      const streamCount = Math.min(laneCount, width < 600 ? 5 : 9);
      horizontalStreams = lanes.slice(0, streamCount).map((y) => ({
        x: random(-sequenceWidth, width),
        y,
        speed: random(48, 100),
        opacity: random(0.22, 0.38),
        bits: makeBits(12),
      }));
    };

    const draw = (time: number) => {
      const elapsed = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
      previous = time;
      context.clearRect(0, 0, width, height);
      setFont();

      const bitSpacing = fontSize * 1.32;
      for (const stream of verticalStreams) {
        stream.y += stream.speed * elapsed;
        if (stream.y > height + fontSize) {
          stream.y =
            -stream.bits.length * bitSpacing - random(0, height * 0.35);
          stream.bits = makeBits(8);
          stream.speed = random(30, 80);
        }

        for (let index = 0; index < stream.bits.length; index++) {
          const fade = (index + 1) / stream.bits.length;
          context.fillStyle = `rgba(${accent}, ${stream.opacity * fade})`;
          context.fillText(
            stream.bits[index],
            stream.x,
            stream.y + index * bitSpacing,
          );
        }
      }

      for (const stream of horizontalStreams) {
        stream.x += stream.speed * elapsed;
        if (stream.x > width + fontSize) {
          stream.bits = makeBits(12);
          stream.x =
            -context.measureText(stream.bits).width - random(0, width * 0.2);
          stream.speed = random(48, 100);
          stream.opacity = random(0.22, 0.38);
        }

        context.fillStyle = `rgba(${accent}, ${stream.opacity})`;
        context.fillText(stream.bits, stream.x, stream.y);
      }

      frame = window.requestAnimationFrame(draw);
    };

    const syncMotion = () => {
      window.cancelAnimationFrame(frame);
      previous = 0;
      context.clearRect(0, 0, width, height);
      if (!motion.matches && !document.hidden) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const observer = new MutationObserver(readAccent);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    readAccent();
    reset();
    syncMotion();

    window.addEventListener("resize", reset);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", reset);
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);

  return <canvas className="binary-rain" ref={canvasRef} aria-hidden="true" />;
};

export default BinaryRain;
