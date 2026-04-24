import type { NextApiRequest, NextApiResponse } from "next";
import { notion, pageToTask } from "../../../lib/notion";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

const STATUS_CYCLE: Record<string, string> = {
  "Not Started": "In Progress",
  "In Progress": "Done",
  Done: "Done",
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PATCH") return res.status(405).end();

  const { id } = req.query as { id: string };
  const { status } = req.body as { status?: string };

  if (!status) return res.status(400).json({ error: "status required" });

  const page = await notion.pages.update({
    page_id: id,
    properties: { Status: { status: { name: status } } },
  });

  const task = pageToTask(page as PageObjectResponse);
  res.status(200).json({ task });
}
