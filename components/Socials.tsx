import React from "react";
import classNames from "classnames";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import GlassPanel from "./GlassPanel";
import { trackClick } from "../lib/events";

const Socials = (props: { visible: boolean; crossClick: any }) => {
	return (
		<>
			<div
				className={classNames({
					"fixed inset-x-8 inset-y-20 md:left-auto md:right-6 md:inset-y-10 md:w-[25vw] transition-transform ease-in-out duration-500": true,
					"translate-x-[1000px]": !props.visible,
					"translate-x-0": props.visible,
				})}
			>
				<GlassPanel
					rounded="rounded-3xl"
					enableLensing={false}
					className="h-full justify-between"
				>
					<ul
						className="flex flex-col gap-4 px-10 py-10 text-3xl font-bold"
						style={{ fontFamily: "'Geist Pixel', serif" }}
					>
						<li
							className="flex flex-row-reverse cursor-pointer hover:text-[#f7057a] transition-colors"
							onClick={() => {
								props.crossClick();
							}}
						>
							<RxCross2 />
						</li>
						<li className="py-3 hidden md:block">
							<Image
								src="/program-badges-96.png"
								alt="program badges"
								width={96}
								height={96}
							/>
						</li>
						<li className="cursor-pointer transition-colors hover:text-[#f7057a]">
							<a
								href="https://www.linkedin.com/in/pratham-sharma-278aab212/"
								target="_blank"
								rel="noopener noreferrer"
								onClick={() => trackClick("social:linkedin")}
							>
								LinkedIn
							</a>
						</li>
						<li className="cursor-pointer transition-colors hover:text-[#f7057a]">
							<a
								href="https://twitter.com/prrrathm"
								target="_blank"
								rel="noopener noreferrer"
								onClick={() => trackClick("social:twitter")}
							>
								Twitter
							</a>
						</li>
						<li className="cursor-pointer transition-colors hover:text-[#f7057a]">
							<a
								href="https://github.com/prrrathm"
								target="_blank"
								rel="noopener noreferrer"
								onClick={() => trackClick("social:github")}
							>
								Github
							</a>
						</li>
						<li className="cursor-pointer transition-colors hover:text-[#f7057a]">
							<a
								href="https://instagram.com/prrrathm"
								target="_blank"
								rel="noopener noreferrer"
								onClick={() => trackClick("social:instagram")}
							>
								Instagram
							</a>
						</li>
					</ul>
					<div className="h-[15vh] border-t border-white/10 rounded-b-3xl flex items-center justify-center">
						<span className="text-gray-400 text-sm">Let&apos;s connect</span>
					</div>
				</GlassPanel>
			</div>
		</>
	);
};

export default Socials;
