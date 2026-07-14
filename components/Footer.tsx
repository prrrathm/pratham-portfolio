import Link from "next/link";

const Footer = () => {
	const socialLinks = [
		{
			id: "github",
			label: "Github",
			url: "https://github.com/prrrathm",
		},
		{
			id: "linkedin",
			label: "Linkedin",
			url: "https://www.linkedin.com/in/pratham-sharma-278aab212/",
		},
		{
			id: "substack",
			label: "Substack",
			url: "https://prrrathm.substack.com",
		},
	];

	const buildTools = [
		{
			id: "nextjs",
			label: "Next.js",
			url: "https://nextjs.org",
		},
		{
			id: "tailwind",
			label: "Tailwind",
			url: "https://tailwindcss.com",
		},
		{
			id: "threejs",
			label: "Three.js",
			url: "https://threejs.org",
		},
		{
			id: "motion.js",
			label: "Motion.js",
			url: "https://motion.dev",
		},
	];

	return (
		<div
			style={{ fontFamily: "'Geist Pixel', serif" }}
			className="w-full pt-20 pb-10 md:pb-64 px-5"
		>
			<div className="rounded-2xl p-8">
				<div className="flex flex-col md:flex-row justify-between items-center gap-6">
					<div className="flex gap-6 text-lg font-semibold">
						{socialLinks.map((item) => (
							<Link
								key={item.id}
								href={item.url}
								target="_blank"
								className="text-zinc-200 hover:text-white hover:drop-shadow-lg cursor-pointer transition-colors"
							>
								{item.label}
							</Link>
						))}
					</div>
					<div className="flex text-sm md:text-lg text-zinc-500 font-medium gap-1">
						Built with
						{buildTools.map((item, iter) => (
							<Link
								key={item.id}
								href="https://nextjs.org"
								target="_blank"
								className="hover:underline underline-offset-2 text-[#f7057a]"
							>
								{item.label}
								{iter < buildTools.length - 1 ? "," : "."}
							</Link>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Footer;
