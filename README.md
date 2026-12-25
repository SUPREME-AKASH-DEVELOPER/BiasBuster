# BiasBuster

Who does your job post leave out?

Paste a job post and BiasBuster marks wording that tends to push people away: gendered words, age hints, "native speaker", "able-bodied", school names. Ten paper applicants stand up out of the post like a pop-up book. A group folds flat while wording aimed against it remains, and stands back up when you fix it.

**Live:** https://bias-buster-wheat.vercel.app

## What it does

- Marks phrases as you type and says why each one is there
- Changes one phrase or all of them, keeping capitals and a/an right
- Lets you keep a phrase you mean
- Undo, copy and download

## What it doesn't do

It matches a fixed list in [`biasAnalyzer.ts`](src/utils/biasAnalyzer.ts). There is no AI and no sense of context, and it reads English only. A clean result doesn't prove a post is fair.

Everything runs in the browser. Nothing you paste is uploaded.

## Run it

```bash
npm install
npm run dev
```

Built with React, TypeScript, Vite and Tailwind CSS. The people are drawn in SVG by hand, and all the paper on the page comes from one crumpled texture blended into each colour (`src/index.css`).
