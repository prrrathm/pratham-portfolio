/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "../styles/globals.css";
import Providers from "./providers";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
	title: "Pratham Sharma",
	description: "Full Stack Developer based in Delhi",
	keywords:
		"Pratham Sharma Fullstack Frontend Developer React Reactjs Nextjs Freelancer",
	icons: {
		icon: "/icon.png",
		shortcut: "/icon.png",
		apple: "/apple-icon.png",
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
				<Providers>
					<Navbar />
					{children}
				</Providers>
			</body>
		</html>
	);
}
