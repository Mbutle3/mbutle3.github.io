---
title: Local case study fixture
description: Local development fixture. This project is not part of the published site.
status: in-progress
category: Tooling
stack:
  - TypeScript
  - Angular
repository: https://example.com/local-case-study
demo: https://example.com/local-case-study/demo
featured: true
---

## Problem

The fixture exists so prerender coverage can load one case study without publishing a fictional project.

## Architecture

A Markdown file outside `src/content` is included only when `INCLUDE_FIXTURES=1`.

## Technical decisions

The published build does not set that variable, so this page is absent from the sitemap and the static output.

## Trade-offs

A second build is required to prove parameterized prerendering. The published artifact stays limited to real records.

## Screenshots

![Diagram of the fixture boundary](/images/fixtures/local-case-study.svg)
