"use client";

import { useState } from "react";
import Footer from "../components/Footer";
import WorkCard from "../components/WorkCard";
import BlogCard from "../components/BlogCard";
import workData from "../public/workData.json";
import blogData from "../public/blogData.json";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import Typewriter from "../components/Typewriter";
import ParallaxSection from "../components/ParallaxSection";
import GlassPanel from "../components/GlassPanel";
import { trackClick } from "../lib/events";

export default function Home() {
	const [hoveredProject, setHoveredProject] = useState<number | null>(null);

	return (
		<main className="text-zinc-100 px-6 md:px-56 flex flex-col gap-20 items-center md:items-start antialiased relative z-10 min-h-screen bg-transparent">
			{/* Hero Section */}
			<ParallaxSection direction="down" offset={200} className="w-full">
				<div className="flex flex-col gap-8 w-fit md:min-h-[85vh] justify-center tracking-wide mt-16  mb-16 md:mt-32 mx-2 md:m-10 md:mb-0">
					<div className="flex flex-col gap-4">
						<motion.h1
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: "easeOut" }}
							className="text-3xl md:text-[3rem] leading-tight text-white"
							style={{ fontFamily: "'Pixelify Sans', serif" }}
						>
							Hello! I&apos;m Prath
							<span className="text-[#f7057a] cursor-pointer">m.</span>
						</motion.h1>
						<motion.h1
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
							className="text-5xl md:text-[4.5rem] font-bold h-24"
							style={{
								fontFamily: "'Pixelify Sans', sans-serif",
								fontOpticalSizing: "auto",
							}}
						>
							<Typewriter
								words={[
									"a FullStack Developer",
									"a Software Engineer",
									"a Product Engineer",
									"a Founding Engineer",
								]}
							/>
						</motion.h1>
					</div>
					<div className="flex flex-row-reverse">
						<p
							className="text-xl md:text-2xl md:w-1/2 text-zinc-200 leading-relaxed text-justify"
							style={{ fontFamily: "'Geist Pixel', serif" }}
						>
							I&apos;m a Fullstack Developer working from Delhi. Started
							learning how to code when I was 12, ever since then I&apos;ve been
							building systems with state of the art technologies.
						</p>
					</div>
				</div>
			</ParallaxSection>

			{/* Projects Section */}
			<ParallaxSection offset={200} direction="down">
				<div className="flex my-32 flex-col gap-10 pb-36 w-full relative">
					<div className="flex w-full items-center gap-8">
						<h2
							className="text-4xl md:text-5xl font-bold text-white"
							style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
						>
							What I've been up to?
						</h2>
						{/* <div className="hidden md:block bg-gradient-to-r from-blue-500/40 to-transparent h-[1px] w-full"></div> */}
					</div>
					<div className="flex gap-8">
						<div
							className="grid grid-cols-1 gap-6 min-h-[30vh] px-5 md:px-0 flex-1"
							style={{ fontFamily: "'Geist Pixel', serif" }}
						>
							{workData.map((item, index) => (
								<li
									key={item.link}
									className="basis-1/3 w-full list-decimal marker:text-[#f7057a] marker:font-bold"
									onMouseEnter={() => setHoveredProject(index)}
									onMouseLeave={() => setHoveredProject(null)}
								>
									<Link
										href={item.link}
										target="_blank"
										className="text-2xl font-extrabold hover:text-[#f7057a] drop-shadow-sm
										hover:drop-shadow-[#f7057a]"
										onClick={() => trackClick(`project:${item.title}`, { url: item.link })}
									>
										{item.title}
									</Link>
								</li>
							))}
						</div>

						{/* Project Detail Card - Desktop only */}
						<div className="hidden md:block w-80 shrink-0">
							<AnimatePresence mode="wait">
								{hoveredProject !== null && (
									<motion.div
										key={hoveredProject}
										initial={{ opacity: 0, x: 20, scale: 0.95 }}
										animate={{ opacity: 1, x: 0, scale: 1 }}
										exit={{ opacity: 0, x: -20, scale: 0.95 }}
										transition={{ duration: 0.3, ease: "easeOut" }}
										className="sticky top-32"
									>
										<GlassPanel
											rounded="rounded-2xl"
											// enableLensing={false}
											className="p-6"
										>
											<div
												className="flex flex-col gap-4"
												style={{ fontFamily: "'Geist Pixel', serif" }}
											>
												<h3 className="text-2xl font-bold text-white">
													{workData[hoveredProject].title}
												</h3>
												<p className="text-zinc-400 text-sm leading-relaxed">
													{workData[hoveredProject].desc}
												</p>
												<div className="flex flex-wrap gap-2">
													{workData[hoveredProject].tech.map((tag) => (
														<span
															key={tag}
															className="text-xs px-3 py-1.5 rounded-full bg-white/8 text-[#f7057a] font-bold border border-[#f7057a]"
														>
															{tag}
														</span>
													))}
												</div>
												<Link
													href={workData[hoveredProject].link}
													target="_blank"
													className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 pt-2"
													onClick={() => trackClick(`project-view:${workData[hoveredProject].title}`, { url: workData[hoveredProject].link })}
												>
													View Project
													<svg
														className="w-4 h-4"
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
												</Link>
											</div>
										</GlassPanel>
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					</div>
				</div>
			</ParallaxSection>

			{/* Blogs Section */}
			<ParallaxSection offset={200} direction="down" className="w-full">
				<div className="flex flex-col gap-10 pb-36 w-full">
					<div className="flex w-full items-center gap-8">
						<h2
							className="text-4xl md:text-5xl font-bold text-white"
							style={{ fontFamily: "'Geist Pixel', serif" }}
						>
							Read my Blogs
						</h2>
						{/* <div className="hidden md:block bg-gradient-to-r from-purple-500/40 to-transparent h-[1px] w-full"></div> */}
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{blogData.map((item, iter) => (
							<BlogCard
								key={iter}
								title={item.title}
								excerpt={item.excerpt}
								date={item.date}
								readTime={item.readTime}
								tags={item.tags}
								link={item.link}
							/>
						))}
					</div>
				</div>
			</ParallaxSection>
			<ParallaxSection offset={200} direction="down" className="w-full">
				{/* Footer */}
				<Footer />
			</ParallaxSection>
		</main>
	);
}
