"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-viewport interactive dot grid animation.
 *
 * Renders a grid of dots that gently wave in a sine pattern and react to the
 * cursor: dots near the mouse are pushed upward, grow larger, and brighten
 * with a soft glow ring.
 *
 * Uses Canvas 2D for zero-dependency rendering. The canvas is mounted
 * client-side only (via `mounted` state) to avoid SSR hydration mismatches.
 * DPR-aware scaling keeps the grid crisp on Retina/HiDPI displays.
 */
export default function InteractiveCanvas() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [mounted, setMounted] = useState(false);

	// Mark component as mounted so the canvas only renders in the browser.
	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!mounted) return;
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		// Device pixel ratio ensures sharp rendering on HiDPI screens.
		// Canvas buffer is scaled up, then CSS keeps it at viewport size.
		const dpr = window.devicePixelRatio || 1;

		const resize = () => {
			canvas.width = window.innerWidth * dpr;
			canvas.height = window.innerHeight * dpr;
		};
		resize();

		// Grid spacing in CSS pixels. Controls dot density — smaller = more dots.
		const GAP = 24;
		let cols = Math.ceil(window.innerWidth / GAP) + 1;
		let rows = Math.ceil(window.innerHeight / GAP) + 1;

		interface Dot {
			bx: number; // base X position (grid origin, never changes)
			by: number; // base Y position (grid origin, never changes)
			x: number; // current X (updated each frame by wave + mouse push)
			y: number; // current Y (updated each frame by wave + mouse push)
		}

		// Build the initial grid of dots evenly spaced across the viewport.
		let dots: Dot[] = [];
		const rebuildGrid = () => {
			cols = Math.ceil(window.innerWidth / GAP) + 1;
			rows = Math.ceil(window.innerHeight / GAP) + 1;
			dots = [];
			for (let c = 0; c < cols; c++) {
				for (let r = 0; r < rows; r++) {
					dots.push({ bx: c * GAP, by: r * GAP, x: c * GAP, y: r * GAP });
				}
			}
		};
		rebuildGrid();

		// Mouse position in CSS pixels. Off-screen default so dots start undisturbed.
		let mx = -9999;
		let my = -9999;
		const onMouse = (e: MouseEvent) => {
			mx = e.clientX;
			my = e.clientY;
		};
		const onResize = () => {
			resize();
			rebuildGrid();
		};

		let time = 0;
		let raf = 0;

		// Main animation loop — called every frame via requestAnimationFrame.
		const draw = () => {
			time += 0.025;
			const w = window.innerWidth;
			const h = window.innerHeight;

			// Reset transform each frame so DPR scaling doesn't compound.
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);

			// --- Background grid lines ---
			// Subtle vertical and horizontal lines at GAP intervals.
			ctx.lineWidth = 0.2;
			ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
			for (let x = 0; x <= w; x += GAP) {
				ctx.beginPath();
				ctx.moveTo(x, 0);
				ctx.lineTo(x, h);
				ctx.stroke();
			}
			for (let y = 0; y <= h; y += GAP) {
				ctx.beginPath();
				ctx.moveTo(0, y);
				ctx.lineTo(w, y);
				ctx.stroke();
			}

			// --- Dot rendering with wave + mouse interaction ---
			for (const d of dots) {
				// Distance from this dot's base position to the cursor.
				const dx = mx - d.bx;
				const dy = my - d.by;
				const dist = Math.sqrt(dx * dx + dy * dy);

				// Continuous sine/cosine wave creates a gentle, organic ripple.
				// Frequency (0.005) controls wave wavelength; amplitude (8) controls height.
				const waveY = Math.sin(d.bx * 0.005 + time) * 8;
				const waveX = Math.cos(d.by * 0.005 + time) * 8;

				// Mouse proximity effects: dots within 200px of cursor are affected.
				// Smoothstep easing (smooth) gives a natural falloff instead of linear.
				let pushY = 0;
				let size = 1.5;
				let alpha = 0.3;
				// if (dist < 200) {
				// 	const t = 1 - dist / 200; // 1 at cursor, 0 at edge of influence
				// 	const smooth = t * t * (3 - 2 * t); // smoothstep interpolation
				// 	pushY = -smooth * 30; // push dot upward
				// 	size = 3 + smooth * 1.2; // grow dot
				// 	alpha = 0.6 + smooth * 0.35; // brighten
				// }

				// Final position = base grid + wave oscillation + mouse displacement.
				d.x = d.bx + waveX;
				d.y = d.by + waveY + pushY;

				// Draw the dot.
				ctx.beginPath();
				ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(100, 100, 100, ${alpha})`;
				ctx.fill();

				// Glow ring: larger, fainter circle drawn behind dots near the cursor.
				if (dist < 200) {
					const t = 1 - dist / 200;
					const smooth = t * t * (3 - 2 * t);
					ctx.beginPath();
					ctx.arc(d.x, d.y, size + 2 * smooth, 0.5, Math.PI * 2);
					ctx.fillStyle = `rgba(247, 5, 112, ${smooth * 0.4})`;
					ctx.fill();
				}
			}

			raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);

		window.addEventListener("mousemove", onMouse);
		window.addEventListener("resize", onResize);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("mousemove", onMouse);
			window.removeEventListener("resize", onResize);
		};
	}, [mounted]);

	if (!mounted) return null;

	return (
		<canvas
			ref={canvasRef}
			className="fixed top-0 left-0 pointer-events-none"
			style={{
				width: "100vw",
				height: "100vh",
				zIndex: 1,
			}}
		/>
	);
}
