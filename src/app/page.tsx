/** @format */

import { Github, Linkedin, Mail, ArrowRight, ExternalLink } from "lucide-react";

const data = {
	name: "Your Name",
	role: "Frontend Developer",
	tagline: "I build fast, accessible web apps.",
	location: "Dhaka, Bangladesh",
	email: "you@example.com",
	socials: [
		{ label: "GitHub", href: "https://github.com/your", Icon: Github },
		{ label: "LinkedIn", href: "https://linkedin.com/in/your", Icon: Linkedin },
		{ label: "Email", href: "mailto:you@example.com", Icon: Mail },
	],
	projects: [
		{
			title: "Project Alpha",
			description: "Next.js landing page with CMS & ISR.",
			tech: ["Next.js", "Tailwind", "Vercel"],
			live: "#",
			repo: "#",
			image:
				"https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
		},
		{
			title: "Task Pilot",
			description: "Offline‑first task manager (PWA)",
			tech: ["React", "IndexedDB", "Workbox"],
			live: "#",
			repo: "#",
			image:
				"https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=1200&auto=format&fit=crop",
		},
		{
			title: "API Explorer",
			description: "REST client in the browser with code snippets.",
			tech: ["Vite", "TypeScript"],
			live: "#",
			repo: "#",
			image:
				"https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
		},
	],
};

export default function Home(){
  return (
		<main>
			<Nav />
			<Hero />
			<About />
			<Projects />
			<Skills />
			<Contact />
			<Footer />
		</main>
	);
}

function Nav() {
	const links = [
		{ label: "About", href: "#about" },
		{ label: "Projects", href: "#projects" },
		{ label: "Skills", href: "#skills" },
		{ label: "Contact", href: "#contact" },
	];
	return (
		<header className='sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-slate-900/60 border-b border-slate-200/50 dark:border-slate-800'>
			<div className='container flex items-center justify-between py-3'>
				<a href='#home' className='font-semibold tracking-tight'>
					{data.name}
				</a>
				<nav className='hidden md:flex gap-6 text-sm'>
					{links.map((l) => (
						<a key={l.href} href={l.href} className='hover:opacity-70'>
							{l.label}
						</a>
					))}
				</nav>
				<a
					href='#contact'
					className='inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-100 dark:hover:bg-slate-800'>
					Hire me <ArrowRight size={16} />
				</a>
			</div>
		</header>
	);
}

function Hero() {
	return (
		<section id='home' className='section'>
			<div className='container grid gap-8 md:grid-cols-2 md:items-center'>
				<div>
					<h1 className='text-3xl md:text-5xl font-bold tracking-tight'>
						{data.name}
					</h1>
					<p className='mt-2 text-lg text-slate-600 dark:text-slate-300'>
						{data.role}
					</p>
					<p className='mt-4 max-w-prose text-slate-700 dark:text-slate-300'>
						{data.tagline}
					</p>
					<div className='mt-6 flex gap-3'>
						{data.socials.map(({ label, href, Icon }) => (
							<a
								key={label}
								href={href}
								aria-label={label}
								className='rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2'>
								<Icon size={18} />{" "}
								<span className='hidden sm:inline'>{label}</span>
							</a>
						))}
					</div>
				</div>
				<div className='rounded-2xl bg-slate-100 dark:bg-slate-800 aspect-[4/3]' />
			</div>
		</section>
	);
}

function About() {
	return (
		<section id='about' className='section'>
			<div className='container'>
				<h2 className='text-2xl md:text-3xl font-semibold'>About</h2>
				<p className='mt-4 max-w-2xl text-slate-700 dark:text-slate-300'>
					Passionate developer focused on delightful UX, performance, and clean
					code. I love building products end‑to‑end and collaborating across
					design and engineering.
				</p>
			</div>
		</section>
	);
}

function Projects() {
	return (
		<section id='projects' className='section'>
			<div className='container'>
				<h2 className='text-2xl md:text-3xl font-semibold'>Projects</h2>
				<div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
					{data.projects.map((p) => (
						<article
							key={p.title}
							className='group rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-lg transition-shadow'>
							<div className='aspect-[4/3] bg-slate-100 dark:bg-slate-800'>
								{/* Replace with next/image if you prefer */}
								<img
									src={p.image}
									alt=''
									className='h-full w-full object-cover'
								/>
							</div>
							<div className='p-4'>
								<h3 className='font-semibold'>{p.title}</h3>
								<p className='mt-2 text-sm text-slate-600 dark:text-slate-300'>
									{p.description}
								</p>
								<div className='mt-3 flex flex-wrap gap-2'>
									{p.tech.map((t) => (
										<span
											key={t}
											className='text-xs rounded-full border border-slate-200 dark:border-slate-700 px-2 py-1'>
											{t}
										</span>
									))}
								</div>
								<div className='mt-4 flex gap-3'>
									<a
										href={p.live}
										className='inline-flex items-center gap-1 text-sm hover:underline'>
										Live <ExternalLink size={14} />
									</a>
									<a
										href={p.repo}
										className='inline-flex items-center gap-1 text-sm hover:underline'>
										Code <ExternalLink size={14} />
									</a>
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

function Skills() {
	const skills = [
		"JavaScript",
		"TypeScript",
		"React",
		"Next.js",
		"Node.js",
		"Tailwind",
		"CSS",
		"Git",
		"REST",
		"GraphQL",
	];
	return (
		<section id='skills' className='section'>
			<div className='container'>
				<h2 className='text-2xl md:text-3xl font-semibold'>Skills</h2>
				<div className='mt-6 flex flex-wrap gap-2'>
					{skills.map((s) => (
						<span
							key={s}
							className='text-sm rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1.5'>
							{s}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}

function Contact() {
	return (
		<section id='contact' className='section'>
			<div className='container'>
				<h2 className='text-2xl md:text-3xl font-semibold'>Contact</h2>
				<p className='mt-4 text-slate-700 dark:text-slate-300'>
					Have a project in mind? Let’s talk.
				</p>
				<form
					action='mailto:you@example.com'
					method='post'
					className='mt-6 grid gap-4 max-w-xl'>
					<input
						required
						placeholder='Your name'
						className='rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2'
					/>
					<input
						required
						type='email'
						placeholder='Your email'
						className='rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2'
					/>
					<textarea
						required
						placeholder='Message'
						rows={5}
						className='rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2'
					/>
					<button className='rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 w-fit'>
						Send
					</button>
				</form>
			</div>
		</section>
	);
}

function Footer() {
	return (
		<footer className='py-10 border-t border-slate-200 dark:border-slate-800'>
			<div className='container text-sm text-slate-500'>
				© {new Date().getFullYear()} {data.name}. All rights reserved.
			</div>
		</footer>
	);
}