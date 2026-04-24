import { NextResponse } from "next/server";
import { notion, pageToTask } from "../../../../lib/notion";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

export async function PATCH(
	request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const { status } = await request.json();
	if (!status) return NextResponse.json({ error: "status required" }, { status: 400 });

	const page = await notion.pages.update({
		page_id: id,
		properties: { Status: { status: { name: status } } },
	});

	const task = pageToTask(page as PageObjectResponse);
	return NextResponse.json({ task });
}
