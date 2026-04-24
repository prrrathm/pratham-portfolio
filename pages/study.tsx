import Head from "next/head";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, Controller } from "react-hook-form";
import type { Task } from "../lib/notion";
import { Card, CardContent, CardHeader } from "../components/ui/card";

const DIFFICULTIES = ["Low", "Mid", "High"];
const PRIORITIES = [0, 1, 2, 3, 4, 5];

const DIFFICULTY_COLOR: Record<string, string> = {
	Low: "bg-green-500/15 text-green-700 dark:text-green-300",
	Mid: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
	High: "bg-red-500/15 text-red-700 dark:text-red-300",
};

const STATUS_NEXT: Record<string, string> = {
	"Not Started": "In Progress",
	"In Progress": "Done",
	Done: "Done",
};

const STATUS_COLOR: Record<string, string> = {
	"Not Started":
		"bg-slate-500/15 text-slate-700 dark:text-slate-300 border border-slate-300/60 dark:border-slate-600/60",
	"In Progress":
		"bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-300/60 dark:border-blue-600/60",
	Done: "bg-green-500/15 text-green-700 dark:text-green-300 border border-green-300/60 dark:border-green-600/60",
};

interface GenerateFormValues {
	count: number;
	subjects: string[];
	priorities: number[];
	difficulties: string[];
}

function PriorityDots({ value }: { value: number }) {
	return (
		<span className="flex gap-0.5 items-center">
			{[1, 2, 3, 4, 5].map((i) => (
				<span
					key={i}
					className={`w-2 h-2 rounded-full ${
						i <= value
							? "bg-blue-500 dark:bg-blue-400"
							: "bg-slate-300 dark:bg-slate-600"
					}`}
				/>
			))}
		</span>
	);
}

function TaskCard({
	task,
	onStatusChange,
}: {
	task: Task;
	onStatusChange: (id: string, status: string) => void;
}) {
	const next = STATUS_NEXT[task.status] ?? "Not Started";
	const canAdvance = task.status !== "Done";

	return (
		<Card className="w-full max-w-full overflow-hidden flex flex-col gap-3 p-2 md:p-4 hover:border-slate-500 transition-colors">
			<CardHeader className="flex flex-wrap items-start justify-between gap-2 p-0">
				<div className="flex flex-col gap-1 min-w-0 flex-1">
					<Link
						href={task.link ?? `https://notion.so/${task.id.replace(/-/g, "")}`}
						target="_blank"
						rel="noopener noreferrer"
						className="block w-full font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate"
					>
						{task.name}
					</Link>
					<span className="block w-full text-xs text-slate-600 dark:text-slate-400 truncate">
						{task.subject}
					</span>
				</div>
				<button
					disabled={!canAdvance}
					onClick={() => onStatusChange(task.id, next)}
					className={`shrink-0 text-xs px-2 py-1 rounded-lg font-medium transition-colors ${
						STATUS_COLOR[task.status]
					} ${
						canAdvance
							? "cursor-pointer hover:opacity-80"
							: "cursor-default opacity-60"
					}`}
				>
					{task.status}
				</button>
			</CardHeader>
			<CardContent className="flex flex-wrap items-center gap-3 text-xs p-0">
				<span
					className={`px-2 py-0.5 rounded-md ${
						DIFFICULTY_COLOR[task.difficulty] ??
						"bg-slate-500/15 text-slate-700 dark:text-slate-300"
					}`}
				>
					{task.difficulty}
				</span>
				<PriorityDots value={task.priority} />
			</CardContent>
		</Card>
	);
}

function ToggleChip({
	active,
	onClick,
	children,
}: {
	active: boolean;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`text-xs px-3 py-1 rounded-full border transition-colors ${
				active
					? "border-blue-500 bg-blue-500/15 text-blue-700 dark:text-blue-300"
					: "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-400 hover:border-slate-500 dark:hover:border-slate-400"
			}`}
		>
			{children}
		</button>
	);
}

export default function StudyPage() {
	const router = useRouter();
	const [subjects, setSubjects] = useState<string[]>([]);
	const [tasks, setTasks] = useState<Task[]>([]);
	const [loading, setLoading] = useState(false);
	const [generating, setGenerating] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function handleLogout() {
		await fetch("/api/auth/logout", { method: "POST" });
		router.push("/login");
	}

	const { handleSubmit, control, setValue } = useForm<GenerateFormValues>({
		defaultValues: {
			count: 5,
			subjects: [],
			priorities: [0, 1, 2, 3],
			difficulties: [],
		},
	});

	const fetchTodayTasks = useCallback(() => {
		setLoading(true);
		fetch("/api/today-tasks")
			.then((r) => r.json())
			.then((data) => {
				setTasks(data.tasks ?? []);
				const fetchedSubjects: string[] = data.subjects ?? [];
				setSubjects(fetchedSubjects);
				setValue("subjects", fetchedSubjects);
			})
			.catch(() => setError("Failed to load tasks"))
			.finally(() => setLoading(false));
	}, [setValue]);

	useEffect(() => {
		fetchTodayTasks();
	}, [fetchTodayTasks]);

	async function onGenerate(values: GenerateFormValues) {
		setGenerating(true);
		setError(null);
		try {
			const res = await fetch("/api/generate-tasks", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(values),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error ?? "Generation failed");
			// setTasks(data.tasks ?? []);
			fetchTodayTasks();
		} catch (e: any) {
			setError(e.message);
		} finally {
			setGenerating(false);
		}
	}

	async function handleStatusChange(id: string, status: string) {
		setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
		try {
			await fetch(`/api/task/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ status }),
			});
		} catch {
			// optimistic update — revert would need original status
		}
	}

	const done = tasks.filter((t) => t.status === "Done").length;

	return (
		<>
			<Head>
				<title>Study Dashboard — Pratham</title>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>
			<main className="min-h-screen pt-28 md:pt-10 text-slate-900 dark:text-slate-100 px-4 md:px-12 py-10 w-[100%] md:max-w-4xl mx-auto flex flex-col gap-10">
				<div className="flex items-start justify-between gap-4">
					<div>
						<h1 className="text-3xl font-bold tracking-tight">Planner</h1>
						<p className="text-slate-600 dark:text-slate-400 mt-1 text-sm">
							Pick topics for today and track your progress.
						</p>
					</div>
					<button
						onClick={handleLogout}
						className="shrink-0 text-xs px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-slate-500 dark:hover:border-slate-400 transition-colors mt-1"
					>
						Sign out
					</button>
				</div>

				{/* Generate form */}
				<form
					onSubmit={handleSubmit(onGenerate)}
					className="flex flex-col gap-4 p-5 rounded-2xl w-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/40"
				>
					<h2 className="font-semibold text-lg">Generate Tasks</h2>

					<div className="flex flex-col gap-1">
						<label className="text-sm text-slate-600 dark:text-slate-400">
							Number of topics (1–10)
						</label>
						<Controller
							name="count"
							control={control}
							render={({ field }) => (
								<div className="flex items-center gap-2">
									<button
										type="button"
										onClick={() => field.onChange(Math.max(1, field.value - 1))}
										disabled={field.value <= 1}
										className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-slate-500 dark:hover:border-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
									>
										−
									</button>
									<span className="w-6 text-center text-sm font-medium tabular-nums">
										{field.value}
									</span>
									<button
										type="button"
										onClick={() =>
											field.onChange(Math.min(10, field.value + 1))
										}
										disabled={field.value >= 10}
										className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-slate-500 dark:hover:border-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
									>
										+
									</button>
								</div>
							)}
						/>
					</div>

					{subjects.length > 0 && (
						<Controller
							name="subjects"
							control={control}
							render={({ field }) => (
								<div className="flex flex-col gap-2">
									<label className="text-sm text-slate-600 dark:text-slate-400">
										Subjects
									</label>
									<div className="flex flex-wrap gap-2">
										{subjects.map((s) => (
											<ToggleChip
												key={s}
												active={field.value.includes(s)}
												onClick={() =>
													field.onChange(
														field.value.includes(s)
															? field.value.filter((x) => x !== s)
															: [...field.value, s],
													)
												}
											>
												{s}
											</ToggleChip>
										))}
									</div>
								</div>
							)}
						/>
					)}

					<Controller
						name="difficulties"
						control={control}
						render={({ field }) => (
							<div className="flex flex-col gap-2">
								<label className="text-sm text-slate-600 dark:text-slate-400">
									Difficulty{" "}
									<span className="text-slate-500 dark:text-slate-500">
										(all if none selected)
									</span>
								</label>
								<div className="flex flex-wrap gap-2">
									{DIFFICULTIES.map((d) => (
										<ToggleChip
											key={d}
											active={field.value.includes(d)}
											onClick={() =>
												field.onChange(
													field.value.includes(d)
														? field.value.filter((x) => x !== d)
														: [...field.value, d],
												)
											}
										>
											{d}
										</ToggleChip>
									))}
								</div>
							</div>
						)}
					/>

					<Controller
						name="priorities"
						control={control}
						render={({ field }) => (
							<div className="flex flex-col gap-2">
								<label className="text-sm text-slate-600 dark:text-slate-400">
									Priority{" "}
									<span className="text-slate-500 dark:text-slate-500">
										(all if none selected)
									</span>
								</label>
								<div className="flex flex-wrap gap-2">
									{PRIORITIES.map((p) => (
										<ToggleChip
											key={p}
											active={field.value.includes(p)}
											onClick={() =>
												field.onChange(
													field.value.includes(p)
														? field.value.filter((x) => x !== p)
														: [...field.value, p],
												)
											}
										>
											<span className="flex items-center gap-1.5">
												<span className="flex gap-0.5">
													{[1, 2, 3, 4, 5].map((i) => (
														<span
															key={i}
															className={`w-1.5 h-1.5 rounded-full ${
																i <= p
																	? "bg-current"
																	: "bg-slate-400 dark:bg-slate-600"
															}`}
														/>
													))}
												</span>
												{p}
											</span>
										</ToggleChip>
									))}
								</div>
							</div>
						)}
					/>

					<button
						type="submit"
						disabled={generating || loading}
						className="self-start flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold transition-colors text-white"
					>
						{(generating || loading) && (
							<svg
								className="animate-spin w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
							>
								<circle
									className="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									strokeWidth="4"
								/>
								<path
									className="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
								/>
							</svg>
						)}
						{generating
							? "Generating…"
							: loading
							? "Loading…"
							: tasks.length > 0
							? "Re-Generate"
							: "Generate"}
					</button>

					{error && <p className="text-red-400 text-sm">{error}</p>}
				</form>

				{/* Dashboard */}
				<div className="flex flex-col gap-4">
					<div className="flex items-center justify-between">
						<h2 className="font-semibold text-lg">
							Today&apos;s Tasks
							{tasks.length > 0 && (
								<span className="ml-2 text-sm font-normal text-slate-600 dark:text-slate-400">
									{done}/{tasks.length} done
								</span>
							)}
						</h2>
						{tasks.length > 0 && (
							<div className="h-2 w-32 rounded-full bg-slate-300 dark:bg-slate-700 overflow-hidden">
								<div
									className="h-full bg-blue-600 dark:bg-blue-500 transition-all"
									style={{ width: `${(done / tasks.length) * 100}%` }}
								/>
							</div>
						)}
					</div>

					{(loading || generating) && (
						<div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
							<svg
								className="animate-spin w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
							>
								<circle
									className="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									strokeWidth="4"
								/>
								<path
									className="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
								/>
							</svg>
							{generating ? "Generating tasks…" : "Loading…"}
						</div>
					)}

					{!loading && !generating && tasks.length === 0 && (
						<p className="text-slate-600 dark:text-slate-500 text-sm">
							No tasks for today. Generate some above.
						</p>
					)}

					{!loading && !generating && (
						<div className="grid sm:grid-cols-2 gap-3 px-2">
							{tasks.map((task) => (
								<TaskCard
									key={task.id}
									task={task}
									onStatusChange={handleStatusChange}
								/>
							))}
						</div>
					)}
				</div>
			</main>
		</>
	);
}
