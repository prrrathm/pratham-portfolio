import { Client } from "@notionhq/client";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

export const notion = new Client({ auth: process.env.NOTION_API_KEY });
export const DB_ID = process.env.NOTION_DATABASE_ID!;

export interface Task {
  id: string;
  name: string;
  subject: string;
  date: string | null;
  link: string | null;
  status: string;
  priority: number;
  difficulty: string;
}

function prop(page: PageObjectResponse, key: string) {
  return (page.properties as Record<string, any>)[key];
}

export function pageToTask(page: PageObjectResponse): Task {
  const nameProp = prop(page, "Name");
  const name =
    nameProp?.title?.[0]?.plain_text ?? "";

  const subjectProp = prop(page, "Subject");
  const subject =
    subjectProp?.multi_select?.map((o: any) => o.name).join(", ") ??
    subjectProp?.select?.name ??
    "";

  const dateProp = prop(page, "Date");
  const date = dateProp?.date?.start ?? null;

  const linkProp = prop(page, "Link");
  const link = linkProp?.url ?? null;

  const statusProp = prop(page, "Status");
  const status = statusProp?.status?.name ?? statusProp?.select?.name ?? "Not Started";

  const priorityProp = prop(page, "Priority");
  const priority = priorityProp?.number ?? 0;

  const difficultyProp = prop(page, "Difficulty");
  const difficulty = difficultyProp?.select?.name ?? "Low";

  return { id: page.id, name, subject, date, link, status, priority, difficulty };
}

export async function getAllSubjects(): Promise<string[]> {
  const db = await notion.databases.retrieve({ database_id: DB_ID }) as any;
  const subjectProp = db.properties?.["Subject"];
  if (subjectProp?.select?.options) {
    return subjectProp.select.options.map((o: any) => o.name);
  }
  if (subjectProp?.multi_select?.options) {
    return subjectProp.multi_select.options.map((o: any) => o.name);
  }
  return [];
}
