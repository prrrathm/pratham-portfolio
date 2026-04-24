import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
	const token = req.cookies.get("auth")?.value;
	if (token !== process.env.AUTH_SECRET) {
		const loginUrl = new URL("/login", req.url);
		loginUrl.searchParams.set("from", req.nextUrl.pathname);
		return NextResponse.redirect(loginUrl);
	}
	return NextResponse.next();
}

export const config = {
	matcher: ["/study"],
};
