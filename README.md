# Next.js Interactive Syllabus: Lessons and AI Tutor Sketch

Interactive syllabus sketch for Next.js: four weekly lesson outlines, browser progress ticks, and a Socratic AI tutor panel beside the lesson.

Full write-up: https://muhammadrauf.com/interactive-syllabus-ai-tutor-nextjs/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, and the model were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the tutor route, week page, and sidebar contain escaped template literals. Treat this as component sketch material to copy into a real application.

The requirements document promises twelve weeks and a logged in student. The code contains four short hardcoded outlines and no login, enrolment, cohort, instructor view, exercises, quizzes, or assessments. Lesson titles are duplicated between the week page and sidebar, so adding a week means editing both.

Progress lives only in browser storage. The week page dispatches a storage event after toggling completion, but the sidebar never listens for it, so the button and sidebar can disagree until navigation. Corrupted storage can break toggling, stale identifiers can inflate the percentage past one hundred, and a self declared tick is not assessed mastery.

The markdown renderer recognises headings, dash bullets, blank lines, and paragraphs only. Links, bold text, inline code, code fences, ordered lists, tables, and images are not supported, and bullets render without a surrounding list element.

Tutor context and message roles come from the browser. The server does not load the lesson by week identifier, so context can be spoofed and extra system or assistant turns can be supplied. There is no authentication, rate limit, token budget, conversation record, moderation, or Socratic evaluation. Credit: the no key mock response is clearly labelled, although it gives the same sentence for every question.

## What exists

- Home redirect to Week 1 and dynamic week route shape
- Four hardcoded lesson outlines with a simplified renderer
- Sidebar with completion circles and percentage bar
- Mark as Done toggle using browser storage
- Tutor chat panel and streaming route shape with labelled mock fallback

## Installation

```bash
git clone https://github.com/muhammadrauf786/Nextjs-Interactive-Syllabus.git
cd Nextjs-Interactive-Syllabus
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and move lesson context to the server before student use.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start.
2. One content source for weeks, objectives, body, examples, exercises, assessments, order, and version.
3. Maintained markdown or MDX rendering with sanitised output and accessible semantics.
4. Student accounts, enrolment, server progress, completion separate from mastery.
5. Shared validated progress state, unknown weeks ignored, sidebar and button tested together.
6. Tutor route accepts a week identifier only, loads context server side, student messages only, auth, rate limits, token budgets, typed errors.
7. Socratic evaluation, transcript privacy, instructor review, human escalation.
8. Responsive layout, labelled controls, progress semantics, reduced motion, per lesson chat scope.
9. Tests for unknown weeks, corrupted storage, stale progress, context spoofing, role injection, mock mode, provider failure, mobile layout.

## Testing

Needed coverage: progress toggle and sidebar sync, corrupted and stale storage, unknown week, markdown shapes, context spoofing, message role injection, mock mode, and responsive layout.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Four outlines, not twelve weeks, no login or instructor view
- Browser only progress, sidebar disagreement, no assessed mastery
- Markdown renderer supports only headings, bullets, paragraphs
- Client supplied tutor context and roles, open route, raw provider errors
- Fixed columns with no small screen plan

## Contributing

See CONTRIBUTING.md. Synthetic lessons and student data only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
