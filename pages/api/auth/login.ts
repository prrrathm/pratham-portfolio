import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
	if (req.method !== "POST") return res.status(405).end();

	const { password } = req.body ?? {};
	if (!password || password !== process.env.AUTH_PASSWORD) {
		return res.status(401).json({ error: "Invalid password" });
	}

	res.setHeader(
		"Set-Cookie",
		`auth=${process.env.AUTH_SECRET}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}`,
	);
	res.status(200).json({ ok: true });
}
