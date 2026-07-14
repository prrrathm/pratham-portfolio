"use client";

import { useId, type ReactNode, type CSSProperties } from "react";

interface GlassPanelProps {
	children: ReactNode;
	className?: string;
	/** Tailwind rounding class, e.g. "rounded-3xl" — must match across panel + filter + sheen */
	rounded?: string;
	/** 0–1, opacity of the tint layer */
	tint?: number;
	/** backdrop blur in px (non-Safari uses SVG filter, Safari uses this as fallback blur) */
	blur?: number;
	/** feDisplacementMap scale — 15 (subtle) to 40 (strong lensing) */
	distortion?: number;
	/** disable the SVG lensing entirely, just use blur+sheen (cheaper, safer for grids) */
	enableLensing?: boolean;
	hoverScale?: boolean;
	as?: "div" | "section" | "article";
	style?: CSSProperties;
}

const GlassPanel = ({
	children,
	className = "",
	rounded = "rounded-3xl",
	tint = 0.04,
	blur = 2,
	distortion = 28,
	enableLensing = true,
	hoverScale = false,
	as: Tag = "div",
	style,
}: GlassPanelProps) => {
	const rawId = useId();
	const filterId = `glass-distortion-${rawId.replace(/:/g, "")}`;

	return (
		<Tag
			className={`relative overflow-hidden border border-white/20 flex flex-col ${rounded}
        shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),inset_0_-1px_1px_rgba(0,0,0,0.15),0_8px_32px_rgba(0,0,0,0.2)]
        ${hoverScale ? "transition-all duration-300 hover:scale-[1.02]" : ""}
        ${className}`}
			style={{
				backdropFilter: enableLensing
					? `url(#${filterId}) blur(${Math.max(blur - 8, 1)}px) saturate(150%)`
					: `blur(${blur}px) saturate(150%)`,
				WebkitBackdropFilter: `blur(${blur}px) saturate(150%)`,
				backgroundColor: `rgba(255,255,255,${tint})`,
				...style,
			}}
		>
			{enableLensing && (
				<svg className="absolute w-0 h-0">
					<filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.008 0.012"
							numOctaves="2"
							seed="7"
							result="noise"
						/>
						<feGaussianBlur
							in="noise"
							stdDeviation="2.5"
							result="blurredNoise"
						/>
						<feComponentTransfer in="blurredNoise" result="edgeMask">
							<feFuncA type="discrete" tableValues="1 1 0.9 0.4 0.1 0" />
						</feComponentTransfer>
						<feDisplacementMap
							in="SourceGraphic"
							in2="edgeMask"
							scale={distortion}
							xChannelSelector="R"
							yChannelSelector="G"
						/>
					</filter>
				</svg>
			)}

			{/* top sheen */}
			<div
				className={`pointer-events-none absolute inset-0 opacity-60 ${rounded} bg-gradient-to-b from-white/25 via-transparent to-transparent`}
			/>

			{/* flex-1 fills the panel via flex sizing, not % height — works
          regardless of whether the parent's height comes from h-full,
          min-h-[...], or a fixed value */}
			<div className="relative flex-1 flex flex-col min-h-0">{children}</div>
		</Tag>
	);
};

export default GlassPanel;
