import type { NextApiRequest, NextApiResponse } from "next";
import { notion, DB_ID, pageToTask, getAllSubjects, type Task } from "../../lib/notion";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

function pickWeighted(tasks: Task[], count: number): Task[] {
  const today = new Date();
  const pool = tasks.map((t) => {
    const daysSince = t.date
      ? Math.floor((today.getTime() - new Date(t.date).getTime()) / 86400000)
      : 365;
    const ageFactor = Math.min(daysSince, 90) / 90;
    const priorityFactor = (t.priority ?? 0) / 5;
    const weight = priorityFactor * 0.6 + ageFactor * 0.4 + Math.random() * 0.3;
    return { task: t, weight };
  });
  pool.sort((a, b) => b.weight - a.weight);
  return pool.slice(0, count).map((p) => p.task);
}

function weightedSelect(tasks: Task[], count: number): Task[] {
  const problems = tasks.filter((t) => t.subject.toLowerCase().includes("problem"));
  const others = tasks.filter((t) => !t.subject.toLowerCase().includes("problem"));

  const problemCount = Math.min(Math.round(count * 0.4), problems.length);
  const otherCount = Math.min(count - problemCount, others.length);

  return [...pickWeighted(problems, problemCount), ...pickWeighted(others, otherCount)];
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { count = 10, subjects = [], priorities = [], difficulties = [] } = req.body as {
    count?: number;
    subjects?: string[];
    priorities?: number[];
    difficulties?: string[];
  };

  const conditions: any[] = [];

  if (subjects.length > 0) {
    conditions.push({
      or: subjects.map((s: string) => ({
        property: "Subject",
        multi_select: { contains: s },
      })),
    });
  }

  if (priorities.length > 0) {
    conditions.push({
      or: priorities.map((p: number) => ({
        property: "Priority",
        number: { equals: p },
      })),
    });
  }

  if (difficulties.length > 0) {
    conditions.push({
      or: difficulties.map((d: string) => ({
        property: "Difficulty",
        select: { equals: d },
      })),
    });
  }

  const filter =
    conditions.length === 0 ? undefined :
    conditions.length === 1 ? conditions[0] :
    { and: conditions };

  // Clear today's date from any existing today-tasks before selecting new ones
  const today = new Date().toISOString().split("T")[0];
  const existingToday = await notion.databases.query({
    database_id: DB_ID,
    filter: { property: "Date", date: { equals: today } },
    page_size: 100,
  });
  await Promise.all(
    existingToday.results.map((p) =>
      notion.pages.update({ page_id: p.id, properties: { Date: { date: null } } })
    )
  );

  const pages: PageObjectResponse[] = [];
  let cursor: string | undefined;
  do {
    const response = await notion.databases.query({
      database_id: DB_ID,
      ...(filter ? { filter } : {}),
      ...(cursor ? { start_cursor: cursor } : {}),
      page_size: 100,
    });
    pages.push(...(response.results as PageObjectResponse[]));
    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);

  const allTasks = pages.map(pageToTask);
  const selected = weightedSelect(allTasks, Math.min(count, allTasks.length));

  await Promise.all(
    selected.map((t) =>
      notion.pages.update({
        page_id: t.id,
        properties: {
          Date: { date: { start: today } },
          ...(t.status === "" || t.status === "Done" ? { Status: { status: { name: "Not Started" } } } : {}),
        },
      })
    )
  );

  const subjects_list = await getAllSubjects();
  res.status(200).json({ tasks: selected, subjects: subjects_list });
}
