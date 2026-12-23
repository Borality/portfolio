import type { ImageMetadata } from "astro";
import careLink from "../assets/carelink.jpg";
import fadebook from "../assets/fadebook.jpg";
import pangolivia from "../assets/pangolivia.jpg";
import uniDrop from "../assets/uni-drop.png";
import weCook from "../assets/we-cook.png";

export type Project = {
	title: string;
	category: string;
	description: string;
	image: ImageMetadata;
	alt: string;
	position?: "left" | "center" | "right";
	format?: "webp" | "avif";
	technologies: string[];
	githubUrl: string;
	liveUrl?: string;
};

export const projects: Project[] = [
	{
		title: "UniDrop",
		category: "Mobile & web",
		description:
			"Scan a code to connect a phone and computer, then send files between them. I used WebSockets to coordinate transfers in real time.",
		image: uniDrop,
		alt: "UniDrop mobile screens for signing in, joining a room and choosing files",
		technologies: [
			"React Native",
			"React",
			"Material UI",
			"JavaScript",
			"Socket.io",
			"Node.js",
			"Express",
		],
		githubUrl: "https://github.com/Borality/UniDrop_mobile",
	},
	{
		title: "WeCook",
		category: "Web app",
		description:
			"Find recipes, save favorites and share collections. I built the search and collection views in React and used Firebase to keep recipes in sync across devices.",
		image: weCook,
		position: "left",
		alt: "WeCook home page with a recipe search and food photography",
		technologies: [
			"React",
			"JavaScript",
			"Firebase",
			"Authentication",
			"Database",
			"API",
		],
		githubUrl: "https://github.com/Borality/WeCook",
	},
	{
		title: "Pangolivia",
		category: "Multiplayer game",
		description:
			"Players compete in live trivia rounds with AI-generated questions. I used SignalR to update scores and leaderboards as answers come in.",
		image: pangolivia,
		alt: "Pangolivia trivia home page with a sample multiple-choice question",
		technologies: [
			"React",
			"TypeScript",
			"Vite",
			"TailwindCSS",
			"shadcn/ui",
			"React Query",
			"SignalR",
			"ASP.NET Core",
			"Entity Framework Core",
			"SQL Server",
			"Docker",
			"Azure",
		],
		githubUrl: "https://github.com/250908-NET/Pangolins",
	},
	{
		title: "Fadebook",
		category: "Booking platform",
		description:
			"Clients can book a haircut online. Barbers can manage appointments, look up clients and review business activity from the same platform.",
		image: fadebook,
		alt: "Fadebook booking page with a list of barbershop services",
		technologies: [
			"C#",
			".NET",
			"TypeScript",
			"React",
			"CSS",
			"React Query",
			"Docker",
		],
		githubUrl: "https://github.com/250908-NET/TheNightOwls",
	},
	{
		title: "CareLink",
		category: "Backend API",
		description:
			"I built a REST API for healthcare data with .NET and SQL Server, separated the business logic from storage, and added automated tests and Docker support.",
		image: careLink,
		format: "avif",
		alt: "A cat sleeping on a laptop with code open on the screen",
		technologies: [
			"C#",
			".NET 9",
			"SQL Server",
			"Entity Framework",
			"API",
			"Docker",
			"XUnit",
		],
		githubUrl:
			"https://github.com/250908-NET/TrangayC/tree/main/Projects/CareLink",
	},
];
