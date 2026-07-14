"use client";
import { ThemeProvider } from "next-themes";
import TrackingProvider from "../components/TrackingProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<ThemeProvider enableSystem={false} attribute="class">
			<TrackingProvider>{children}</TrackingProvider>
		</ThemeProvider>
	);
}
