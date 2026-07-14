import React from "react";
import Link from "next/link";

const WorkCard = (props: {
	title: string;
	desc: string;
	link: string;
	skills: Array<string>;
}) => {
	return (
		<div className="group h-full">
			<Link
				href={props.link}
				target="_blank"
				className="block liquid-glass rounded-2xl p-6 h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
			>
				<div className="flex flex-col gap-3 h-full">
					<h3
						className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors"
						style={{ fontFamily: "'Geist Pixel', serif" }}
					>
						{props.title}
					</h3>
					<p className="text-sm text-zinc-400 leading-relaxed flex-grow">
						{props.desc}
					</p>
					<div className="flex flex-wrap gap-2 pt-2">
						{props.skills.map((item, iter) => (
							<span
								key={iter}
								className="text-xs px-3 py-1.5 rounded-full bg-white/8 text-zinc-300 border border-white/10"
							>
								{item}
							</span>
						))}
					</div>
					<div className="flex items-center gap-2 text-sm text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity pt-2">
						<span>View Project</span>
						<svg
							className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M17 8l4 4m0 0l-4 4m4-4H3"
							/>
						</svg>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default WorkCard;
