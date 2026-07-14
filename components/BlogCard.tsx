import Link from "next/link";
import GlassPanel from "./GlassPanel";
import { trackClick } from "../lib/events";
interface BlogPost {
	title: string;
	excerpt: string;
	date: string;
	readTime: string;
	tags: string[];
	link: string;
}

const BlogCard = ({ title, excerpt, date, readTime, tags, link }: BlogPost) => {
	return (
		<Link
			href={link}
			target="_blank"
			className="block group h-full"
			style={{ fontFamily: "'Geist Pixel', serif" }}
			onClick={() => trackClick(`blog:${title}`, { url: link })}
		>
			<GlassPanel hoverScale className="p-6 h-full">
				<div className="flex flex-col gap-3 h-full">
					<div className="flex items-center gap-3 text-sm text-zinc-500">
						<span>{date}</span>
						<span className="w-1 h-1 rounded-full bg-zinc-600"></span>
						<span>{readTime}</span>
					</div>

					<h3 className="text-xl font-bold text-white group-hover:text-[#f7057a] transition-colors">
						{title}
					</h3>

					<p
						className="text-zinc-400 text-sm leading-relaxed line-clamp-3 flex-grow"
						style={{ fontFamily: "'Geist Pixel', serif" }}
					>
						{excerpt}
					</p>

					<div className="flex flex-wrap gap-2 pt-2">
						{tags.map((tag, index) => (
							<span
								key={index}
								className="text-[0.7rem] px-3 py-1.5 rounded-full bg-white/8 text-[#f7057a] font-bold border border-[#f7057a]"
							>
								{tag}
							</span>
						))}
					</div>
				</div>
			</GlassPanel>
		</Link>
	);
};

export default BlogCard;
