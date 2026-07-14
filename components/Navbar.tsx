"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { VscColorMode } from "react-icons/vsc";
import { RxHamburgerMenu } from "react-icons/rx";
import { useTheme } from "next-themes";
import Socials from "./Socials";
import classNames from "classnames";
import GlassPanel from "./GlassPanel";

const Navbar = () => {
	const { systemTheme, theme, setTheme } = useTheme();
	const currentTheme = theme === "system" ? systemTheme : theme;
	const [socialsCard, setSocialsCard] = useState(false);
	const closeSocialsCard = () => {
		setSocialsCard(!socialsCard);
	};

	return (
		<div className="fixed md:top-0 bottom-2 left-0 right-0 md:left-10 md:right-full md:inset-y-9 py-6 px-2 md:py-5 md:flex justify-center items-center z-50 w-max">
			<GlassPanel
				rounded="rounded-3xl"
				// enableLensing={false}
				// tint={0.1}
				// blur={16}
				className="px-5 py-3 md:px-4 md:py-10 md:min-h-[90vh] w-[95vw] md:w-16"
			>
				<div className="flex md:flex-col justify-between items-center flex-1 w-full text-md">
					<Link
						href="/"
						className="transition-colors hover:bg-white/10 p-2 md:p-0 rounded-xl"
					>
						<Image
							src="/program-badges-32.png"
							alt="logo"
							width={32}
							height={32}
						/>
					</Link>
					<ul className="flex md:flex-col gap-5 font-semibold">
						{/* <li>
							<button
								className="drop-shadow-md hover:text-blue-400 hover:drop-shadow-xl hover:ease-out duration-200 transition-colors hover:bg-white/10 p-2 rounded-lg"
								onClick={() =>
									theme == "dark" ? setTheme("light") : setTheme("dark")
								}
							>
								<VscColorMode className="h-5 w-5 text-zinc-300" />
							</button>
						</li> */}
						<li>
							<button
								className="drop-shadow-md hover:text-blue-400 hover:drop-shadow-xl hover:ease-out duration-200 transition-colors hover:bg-white/10 p-2 rounded-lg"
								onClick={() => {
									setSocialsCard(!socialsCard);
								}}
							>
								<RxHamburgerMenu className="h-5 w-5 text-zinc-300" />
							</button>
						</li>
					</ul>
				</div>
			</GlassPanel>

			<div
				className={classNames({
					"fixed inset-0 bg-black/20 transition-opacity ease-in-out duration-300": true,
					"translate-y-[1000px] opacity-0": !socialsCard,
					"translate-x-0 opacity-100": socialsCard,
				})}
				onClick={() => {
					setSocialsCard(!socialsCard);
				}}
			></div>

			<Socials visible={socialsCard} crossClick={closeSocialsCard} />
		</div>
	);
};

export default Navbar;
