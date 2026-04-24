// components/layout/Layout.tsx
import React, { PropsWithChildren } from "react";
import Navbar from "../Navbar";
import { ThemeProvider } from "next-themes";
const Layout = (props: PropsWithChildren) => {
	return (
		<ThemeProvider enableSystem={false} attribute="class">
			<div className="noise-bg h-screen w-screen fixed inset-0"></div>

			<Navbar />
			{props.children}
		</ThemeProvider>
	);
};

export default Layout;
