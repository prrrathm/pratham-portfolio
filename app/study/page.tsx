import type { Metadata } from "next";
import StudyClient from "./StudyClient";

export const metadata: Metadata = {
	title: "Study Dashboard — Pratham",
};

export default function StudyPage() {
	return <StudyClient />;
}
