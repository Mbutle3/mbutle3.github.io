---
title: Constantime
description: A study workflow companion for timed practice, session logs, and streaks. It is live at constantime.net and it is not a coding judge.
status: live
category: Educational Software
stack:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - IndexedDB
  - Supabase
  - PostgreSQL
demo: https://constantime.net/
featured: true
cover: /images/constantime/landing.webp
coverAlt: Public Constantime homepage. The headline sits beside a panel the page labels Dashboard preview, with a focus timer and a question queue.
---

## Overview

Constantime is a study workflow companion for software engineers, computer science students, and developers preparing for technical interviews. The tagline on the product mark is: time each problem, log your session, build your streak.

The public homepage describes it as a focused companion for DSA practice. Solving stays on an external problem site. Constantime organizes the work around those attempts: timing, today's queue, notes, a whiteboard, history, and consistency. Version 0.1.0 is the version recorded in the current repository, and the application is published at [constantime.net](https://constantime.net/). The public site says an account is free and that there is no paid plan.

This page is a case study. It does not link to the source repository.

## Problem

Interview practice usually splits the work across a problem site, a timer, a notes file, a review list, and a calendar. The result is a pile of local state: which problem is next, how long the attempt took, what happened, and what should be revisited.

Constantime is built to hold that workflow in one place without replacing the editor or the judge.

## Solution

The product supports deliberate practice by making the next study action explicit and by keeping unsuccessful attempts in the record. The repository describes the current loop as: choose what to study, work the current queue with a focus timer, record how long the attempt took, mark what happened, revisit work on purpose, write down what was learned, and see whether the practice has been consistent.

A failed attempt is a recorded outcome. The documented statuses are not started, attempted, solved, and skipped. Forward study selects work that has not been started. Retry is an explicit action.

![Public Constantime homepage section contrasting a problem platform with Constantime's study workflow.](/images/constantime/practice-split.webp)

## Product features

The lists below separate what the current repository and the public site describe as available from what the product direction marks as exploration.

### Available now

The repository's current description and the public site support these:

- A dashboard for the signed-in learner, with today's queue and calls to action for the study plan
- Structured study plans
- Timed problem attempts and a focus timer
- A study-session stopwatch
- Completion tracking with solved, attempted, and skipped
- Explicit retry and review
- Learning Studio for technical notes, a flashcard library, mental models, and algorithm recognition drills
- Ask Const, a learning assistant for programming and software engineering questions, including editable voice input in supported browsers
- An Excalidraw whiteboard
- A calendar of study history
- Streaks, experience points, and progression
- Forum, leaderboard, and profile surfaces

The main application requires an account. The public about page says progress lives in the browser and syncs to the cloud while the learner is signed in. Recognition drills and saved drills are documented as staying on the current device.

![Public Constantime homepage section titled Give every problem a real attempt, with a demonstration focus timer.](/images/constantime/focus-preview.webp)

![Public Constantime homepage section titled Keep what you learned, with a demonstration notes card.](/images/constantime/notes-preview.webp)

![Public Constantime homepage section titled See the work add up, with a demonstration calendar. The times and streak on that card are part of the public preview, not a measured result.](/images/constantime/calendar-preview.webp)

The screenshots are sections of the public homepage, including panels that page labels as previews. They are not captures of a signed-in account. Sample times, question counts, and the streak drawn on those panels are part of the marketing page.

### Planned, not shipped as commitments

The product direction lists these as non-binding explorations:

- Stronger adaptive or spaced review
- Personalized plan recommendations
- Broader technical domains beyond data structures and algorithms
- Richer community or creator curricula
- Team or cohort study
- Deeper analytics

Flashcard review exists today. The stronger adaptive review in that list is a later idea, not a claim that a finished spaced-repetition system already drives the study plan. Optional assistance for drafts and questions is separate from the timers, notes, plans, and sessions, which are documented to keep working when that assistance is unavailable.

## Technology stack

### Application

Next.js 16 App Router, React 19, and TypeScript.

### Interface

Tailwind CSS 4.

### On this device

IndexedDB for each signed-in user.

### Account and cloud data

Supabase Auth, PostgreSQL, and row-level security.

### Whiteboard

Excalidraw.

### Verification

Vitest, Playwright, and ESLint.

### Runtime

Node.js 22 or newer.

## Software architecture

The public shape of the system, taken from the repository architecture notes:

- The interface is a Next.js App Router application. React context owns client state.
- Study records for the signed-in user are stored in IndexedDB on the device. Timers and some drill history stay local.
- Authentication is Supabase Auth. The main app is not anonymous.
- Study-plan definitions and plan progress are canonical in PostgreSQL. Client caches are not a second source of truth for that progress.
- The browser pushes and pulls syncable study records through the application's own API. Row-level security applies to the database.
- Service credentials stay on the server. They are not part of the client bundle.

## Engineering challenges

These are constraints the project documentation states. This page does not claim a personal postmortem beyond that record.

- Local persistence and cloud records have to stay distinct. Plan progress belongs to PostgreSQL. Treating a browser cache as a second authority would split the learner's history.
- The study model has to keep attempted, solved, skipped, and not started as different facts, including when an attempt does not end in a solution.
- Session timing is local state. It is not the cursor that decides which plan problem comes next.
- The main experience requires authentication, so the public site can show the product while the study record stays behind the account.
- The interface is desktop-first. Smaller layouts collapse, and they are not the primary design.
- Notes, flashcards, and recognition drills are separate stores even where the Learning Studio groups them in navigation.

## Lessons learned

Documented limitations, not a score:

- The interface is desktop-first.
- Sorting notes by recent edits lacks a dedicated content-updated timestamp.
- Some older question rows may not have a session id, and the sessions view documents a fallback for that case.
- Recognition practice stored only on the device does not follow the learner to another computer.

Further reflections can be added here when they are written down. Nothing else is published in this section yet.

## Project links

The live application is [constantime.net](https://constantime.net/).
