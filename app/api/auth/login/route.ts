import { NextResponse } from "next/server";

export async function POST(request: Request) {
	const { password } = await request.json();
	if (!password || password !== process.env.AUTH_PASSWORD) {
		return NextResponse.json({ error: "Invalid password" }, { status: 401 });
	}
	const response = NextResponse.json({ ok: true });
	response.cookies.set("auth", process.env.AUTH_SECRET!, {
		httpOnly: true,
		path: "/",
		sameSite: "lax",
		maxAge: 60 * 60 * 24 * 7,
	});
	return response;
}
