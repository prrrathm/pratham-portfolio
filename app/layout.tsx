/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "../styles/globals.css";
import Providers from "./providers";
import Navbar from "../components/Navbar";
import InteractiveCanvas from "../components/InteractiveCanvas";

const SITE_URL = "https://prrrathm.com";

export const metadata: Metadata = {
	title: {
		default: "Pratham Sharma — Full Stack Engineer & Founding Engineer",
		template: "%s | Pratham Sharma",
	},
	description:
		"Full Stack Engineer specializing in React, Next.js, Node.js, and cloud-native systems. 12+ years of coding experience. Building production apps from Delhi, India. Open to founding roles and senior engineering positions.",
	keywords: [
		"Pratham Sharma",
		"Full Stack Developer",
		"Software Engineer",
		"Founding Engineer",
		"React Developer",
		"Next.js Developer",
		"Node.js Developer",
		"TypeScript",
		"Web Developer Delhi",
		"India Software Engineer",
		"Startup Engineer",
		"Frontend Engineer",
		"Backend Engineer",
		"Cloud Architecture",
		"Freelance Developer India",
	],
	authors: [{ name: "Pratham Sharma", url: SITE_URL }],
	creator: "Pratham Sharma",
	openGraph: {
		type: "website",
		locale: "en_US",
		url: SITE_URL,
		siteName: "Pratham Sharma — Portfolio",
		title: "Pratham Sharma — Full Stack Engineer & Founding Engineer",
		description:
			"Full Stack Engineer specializing in React, Next.js, Node.js, and cloud-native systems. 12+ years building production apps. Open to founding roles.",
		images: [
			{
				url: `${SITE_URL}/og-image.png`,
				width: 1200,
				height: 630,
				alt: "Pratham Sharma — Full Stack Engineer",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Pratham Sharma — Full Stack Engineer & Founding Engineer",
		description:
			"Full Stack Engineer specializing in React, Next.js, Node.js. 12+ years building production apps. Open to founding roles.",
		images: [`${SITE_URL}/og-image.png`],
		creator: "@prrrathm",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		icon: "/icon.png",
		shortcut: "/icon.png",
		apple: "/apple-icon.png",
	},
	alternates: {
		canonical: SITE_URL,
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<link rel="icon" type="image/png" href="/icon.png" />
				<link rel="apple-touch-icon" href="/apple-icon.png" />
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin=""
				/>
				<link
					href="https://fonts.googleapis.com/css2?family=Lora&display=swap"
					rel="stylesheet"
				/>
			</head>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "Person",
							name: "Pratham Sharma",
							url: SITE_URL,
							jobTitle: "Full Stack Engineer",
							description:
								"Full Stack Engineer specializing in React, Next.js, Node.js, and cloud-native systems. 12+ years of coding experience.",
							address: {
								"@type": "PostalAddress",
								addressLocality: "Delhi",
								addressCountry: "IN",
							},
							sameAs: [
								"https://github.com/prrrathm",
								"https://linkedin.com/in/pratham-sharma-278aab212",
								"https://twitter.com/prrrathm",
								"https://instagram.com/prrrathm",
							],
							knowsAbout: [
								"React",
								"Next.js",
								"Node.js",
								"TypeScript",
								"JavaScript",
								"Python",
								"Cloud Architecture",
								"Full Stack Development",
							],
						}),
					}}
				/>
				<Providers>
					<div className="fixed inset-0 bg-[#0a0a0f] -z-10 max-w-screen" />
					<InteractiveCanvas />
					<Navbar />
					{children}
				</Providers>
			</body>
		</html>
	);
}
