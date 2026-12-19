---
title: 'Reading handwritten receipts with Gemini: what helps'
description: Five prompt habits that made AI far more reliable at reading invoice photos, handwriting included.
date: 2026-12-19
tags: [Gemini, AI, invoices, prompts]
---

<!-- Draft written from your AI Invoice Processing workflow. Edit it into your own voice before publishing. -->

Typed PDF invoices are easy for AI. Phone photos of handwritten receipts are not. These are the habits that made the biggest difference in my invoice workflow.

## 1. Transcribe first, extract second

Don't ask the model to read a photo and fill in fields in one go. First, have Gemini vision **transcribe everything** in the image exactly as written. Then a second AI step pulls structured fields out of that text. Each step is simpler, and when something goes wrong you can see which step caused it.

## 2. Keep labels next to their values

Ask the transcription to keep each label beside its number: _VATable Sales_, _VAT_, _VAT-Exempt Sales_, _Total Amount Due_, _TIN_. Without this, you get a list of numbers and no way to tell which is which.

## 3. Say whose details are whose

A receipt has two names, two addresses and sometimes two TINs: the supplier's and the customer's. Tell the model to make clear which belong to the **supplier**, because that's the one your ledger needs.

## 4. Give it context it can reason with

Handwritten years are a classic error: a 6 can look like a 4. My prompt includes today's date and reminds the model that invoices are normally from the last 12 months and can't be older than the printer's permit date in the footer. I also tell it to use the kind of business to read unclear words: a restaurant receipt probably says "Meals".

## 5. Allow "I don't know"

The most useful line in the prompt: **write [unreadable] for anything you cannot read.** A blank you can spot is far better than a confident wrong amount you can't.

## Bonus: ask if it's an invoice at all

Inboxes contain logos, screenshots and spreadsheets too. The extraction step returns a simple `is_invoice` yes or no, and a filter drops everything else before it reaches the ledger.

---

Drowning in receipts? [Let's automate them](../../#contact).
