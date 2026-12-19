---
title: How I auto-post to Facebook from a Google Sheet with n8n
description: A content calendar the whole team can edit, an AI that writes the captions, and checks that stop a bad post before it goes live.
date: 2026-12-19
tags: [n8n, Facebook, Google Sheets, Gemini]
---

<!-- Draft written from your Luna Elisse workflow. Edit it into your own voice before publishing. -->

Posting products to a Facebook page every day sounds simple until you're the one doing it. Here's the setup I built for an online clothing boutique, which you can copy for your own shop.

## 1. Use a sheet as the calendar

Every post is one row: product name, price, sizes, colours, fabric, selling points, promo, photo links, a date, a time and a **status**. Only rows marked _Ready_ get posted. Anyone on the team can fill in the sheet; nobody needs to touch n8n.

## 2. Check the sheet every 15 minutes

A Schedule trigger runs the workflow every 15 minutes. A small Code node keeps the rows that are _Ready_ and whose date and time has passed, sorts them oldest first and takes **just one**. One post per run means a backlog never floods the page.

Mind the time zone: the Code node reads the date and time in `Asia/Manila`, so "3:00 PM" in the sheet means 3:00 PM for the shop, wherever the server runs.

## 3. Let AI write the caption, with rules

If the row has a hand-written caption, the workflow uses it. If not, Gemini writes one. The prompt gives it a fixed structure (hook, how it looks and feels, a details block, the promo, a call to action, hashtags) and clear rules:

- under 150 words outside the details block
- no ALL CAPS sentences
- **no made-up claims, discounts or stock levels**

## 4. Check before you post

This is the step most tutorials skip. Before anything goes to Facebook, the workflow checks that:

- the caption isn't empty and is under 2,000 characters
- the caption includes the price (catches the AI's worst possible mistake)
- every photo link really returns an image

If a check fails, the row is marked _Failed_ with the reason, and nothing is posted.

## 5. Post the right way for the number of photos

The Facebook Graph API needs a different call for each case:

- **no photo:** post to the page's `/feed`
- **one photo:** post to `/photos`
- **2–10 photos:** upload each photo as unpublished first, then create one `/feed` post that attaches them all

## 6. Write the result back

After posting, the workflow writes the post link and time into the sheet. If Facebook returns an error, that goes into the sheet too. The calendar becomes the log, and the team never has to open n8n to know what happened.

---

Want a setup like this for your page? [Let's talk](../../#contact).
