---
title: Facebook auto-posting for Luna Elisse
client: Luna Elisse · online clothing boutique
summary: The boutique's Facebook page posts itself from a Google Sheet, with AI-written Taglish captions that are checked before anything goes live.
tools: [n8n, Google Sheets, Google Gemini, Facebook Graph API]
order: 1
flow:
  - { label: 'Schedule', detail: 'every 15 minutes' }
  - { label: 'Google Sheets', detail: 'picks the next post due' }
  - { label: 'Gemini', detail: 'writes the caption', ai: true }
  - { label: 'Checks', detail: 'price, length, images' }
  - { label: 'Facebook', detail: 'text, photo or album' }
  - { label: 'Google Sheets', detail: 'logs the link or error' }
highlights:
  - Text, single-photo and 2–10 photo posts
  - Every caption checked before it goes live
  - Every result logged back to the sheet
# TODO: add real results, e.g. { value: '6 hrs', label: 'saved every week' }
results: []
---

<!-- Draft written from the n8n workflow. Review the wording and add real results. -->

## The problem

Every product post on the Luna Elisse Facebook page was made by hand: write a caption, attach the photos, post at the right time, then remember what had already gone out. It's the kind of daily task that's easy to skip on a busy day, and every skipped post is a missed sale.

## What I built

An n8n workflow that turns a Google Sheet into a posting schedule. The team fills in a row per product: name, price, sizes, colours, fabric, selling points, any promo, photo links and a date and time. The workflow does the rest.

## How it works

1. **Picks the next post.** Every 15 minutes, n8n reads the content calendar and takes the oldest row marked _Ready_ whose date and time (Manila time) has passed. Only one post per run, so the page is never flooded.
2. **Writes the caption.** If the row has a hand-written caption, it's used as is. Otherwise Gemini writes one from the product details in the boutique's warm Taglish voice: a hook, a few lines on how it looks and feels, a details block, the promo if there is one, a call to action and the #LunaElisse hashtag. The prompt forbids made-up claims, discounts or stock levels.
3. **Checks before posting.** The caption can't be empty, must stay under 2,000 characters and must include the price. Every photo link is tested to make sure it really is an image. Anything that fails is marked _Failed_ in the sheet with the reason.
4. **Publishes.** Through the Facebook Graph API it posts a text post, a photo post or an album of 2–10 photos (the photos are uploaded first, then attached to one post). Each call retries up to 3 times.
5. **Keeps the record.** The post link and time are written back to the sheet, so the calendar doubles as a log of everything that went out.

## Results

> Results are being measured. TODO: add numbers here, such as posts published and hours saved per week.

## What I learned

- **Let the AI write, but let code check.** One simple rule, "the caption must contain the price", catches the most damaging mistake an AI caption could make.
- **Build a safe test mode.** A single switch makes the workflow publish posts as unpublished, so it can be tested on the real page without customers seeing anything.
- **Log failures where people already look.** Errors go into the same sheet the team uses every day, not into a dashboard nobody opens.
