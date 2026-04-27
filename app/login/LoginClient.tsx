"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginClient() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const from = searchParams?.get("from") ?? "/study";
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ password }),
			});
			if (!res.ok) {
				const data = await res.json();
				setError(data.error ?? "Login failed");
				return;
			}
			router.push(from);
		} catch {
			setError("Something went wrong");
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className="min-h-screen flex items-center justify-center px-4 dark:bg-black bg-white">
			<div className="w-full max-w-sm flex flex-col gap-6">
				<div>
					<h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
						Private area
					</h1>
					<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
						Enter the password to continue.
					</p>
				</div>
				<form onSubmit={handleSubmit} className="flex flex-col gap-4">
					<input
						type="password"
						placeholder="Password"
						autoFocus
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors"
					/>
					{error && (
						<p className="text-red-500 dark:text-red-400 text-sm">{error}</p>
					)}
					<button
						type="submit"
						disabled={loading || !password}
						className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold transition-colors text-white"
					>
						{loading && (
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
						{loading ? "Signing in…" : "Sign in"}
					</button>
				</form>
			</div>
		</main>
	);
}
