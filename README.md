# StarterStack

StarterStack is a minimalist web app that helps beginners install the right development tools from one place.

Instead of searching many websites, learners can:
- Pick a tech domain
- See curated tools for that domain
- Filter by operating system
- Follow level-wise recommendations: Beginner, Intermediate, Advanced
- Open trusted official install links

## Why StarterStack

Beginners often get stuck before writing their first line of code because setup is fragmented.

StarterStack solves that by giving a clear, domain-based starter pack with practical defaults and less noise.

## Current Domains

- Web Development
- Python
- C / C++
- Java
- Mobile Development
- Data Science
- DevOps
- Cybersecurity
- Cloud Computing
- Game Development
- AI / ML Engineering

## Core Features

- Domain cards on the homepage
- Domain-specific tool listing pages
- Search by name/category/tag
- OS filter: Windows, macOS, Linux
- Level filter: Beginner, Intermediate, Advanced
- Tool metadata:
	- Category
	- Level
	- Tags
	- Last verified date
	- Official site and install link

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Project Structure

```text
src/
	app/
		page.tsx
		domains/[domainId]/page.tsx
	components/
		domain-card.tsx
		domain-tools-view.tsx
		filter-bar.tsx
		tool-card.tsx
	data/
		catalog.json
	lib/
		catalog.ts
	types/
		catalog.ts
```

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start local development

```bash
npm run dev
```

3. Open in browser

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev    # start development server
npm run build  # create production build
npm run start  # start production server
npm run lint   # run eslint
```

## Data Source

All starter-pack content currently comes from:

- src/data/catalog.json

Each tool entry includes:
- id
- name
- domainIds
- category
- level
- description
- officialSite
- links (OS-specific)
- tags
- lastVerified

## Content Update Workflow

To add a new domain:
1. Add a domain object inside domains in src/data/catalog.json
2. Add at least 2 to 3 tools mapped to that domainId
3. Ensure links point to official download pages
4. Set appropriate level: beginner, intermediate, or advanced
5. Update lastVerified date

To add a tool to an existing domain:
1. Add a new tool object in tools
2. Include domainId in domainIds
3. Add a Windows link at minimum

## Safety Note

StarterStack links users to external websites. Always verify download files and prefer official vendor pages.

## Roadmap

- Better link validation workflow
- More domains and curated tool packs
- Per-tool install steps
- Beginner checklists and progress tracking

## License

This project is currently unlicensed. Add a license file before public distribution.
