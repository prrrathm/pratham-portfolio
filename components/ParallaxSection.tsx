"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ParallaxSectionProps {
	children: React.ReactNode;
	offset?: number;
	className?: string;
	direction?: "up" | "down";
}

export default function ParallaxSection({
	children,
	offset = 50,
	className = "",
	direction = "up",
}: ParallaxSectionProps) {
	const ref = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});

	const factor = direction === "up" ? 1 : -1;
	const y = useTransform(scrollYProgress, [0, 1], [offset * factor, -offset * factor]);
	const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

	return (
		<motion.div
			ref={ref}
			style={{ y, opacity }}
			className={className}
		>
			{children}
		</motion.div>
	);
}
