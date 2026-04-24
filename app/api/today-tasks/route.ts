import { NextResponse } from "next/server";
import { notion, DB_ID, pageToTask, getAllSubjects } from "../../../lib/notion";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

export async function GET() {
	const today = new Date().toISOString().split("T")[0];

	const response = await notion.databases.query({
		database_id: DB_ID,
		filter: { property: "Date", date: { equals: today } },
		page_size: 100,
	});

	const tasks = (response.results as PageObjectResponse[]).map(pageToTask);
	const subjects = await getAllSubjects();
	return NextResponse.json({ tasks, subjects });
}
