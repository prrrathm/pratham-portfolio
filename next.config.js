/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "media1.tenor.com",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "c.tenor.com",
				pathname: "/**",
			},
		],
	},
};

module.exports = nextConfig;
