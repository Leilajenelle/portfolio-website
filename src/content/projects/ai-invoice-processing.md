---
title: AI invoice processing
client: Online business · bookkeeping
summary: Supplier invoices that arrive by email, as PDFs or phone photos, land in a tax-ready Google Sheets ledger without anyone typing them in.
tools: [n8n, Gmail, Google Gemini, Google Sheets]
order: 2
flow:
  - { label: 'Gmail', detail: 'invoice email arrives' }
  - { label: 'Split', detail: 'one item per attachment' }
  - { label: 'Read', detail: 'PDF text or photo (Gemini vision)', ai: true }
  - { label: 'Extract', detail: 'supplier, TIN, VAT, totals', ai: true }
  - { label: 'Filter', detail: 'real invoices only' }
  - { label: 'Google Sheets', detail: 'new ledger row' }
highlights:
  - Reads PDFs and phone photos, handwriting included
  - Several invoices in one email, all processed
  - Non-invoices skipped automatically
# TODO: add real results, e.g. { value: '120', label: 'invoices processed a month' }
results: []
---

<!-- Draft written from the n8n workflow. Review the wording and add real results. -->

## The problem

Supplier invoices came in by email as PDFs and phone photos, some of them handwritten. For tax filing, each one had to be opened and typed into a ledger: supplier, TIN, address, receipt number and type, date, and the VATable, non-VAT, VAT and gross amounts. It was slow, and a single typo could throw off the month.

## What I built

An n8n workflow that watches the inbox and turns each invoice into a clean ledger row in Google Sheets, in the same columns the bookkeeping already used.

## How it works

1. **Catches invoice emails.** A Gmail trigger checks the inbox every minute for service-invoice emails with a PDF or photo attached.
2. **Splits the attachments.** Each PDF or image becomes its own item, so an email carrying five invoices produces five rows.
3. **Reads the document.** PDFs are read as text. Photos go to Gemini vision, which transcribes everything, handwriting included, keeping each label next to its value and separating the supplier's details from the customer's.
4. **Extracts the data.** AI pulls out structured fields: supplier name, TIN and address, receipt number, receipt type (Invoice Receipt, Official Receipt or paper only), date, description, the amounts and the expense type.
5. **Skips what isn't an invoice.** Screenshots, transaction lists, logos and ads are recognised and dropped.
6. **Writes the ledger row.** Dates are formatted, the month is filled in, and the row is added to the invoice ledger.

## Results

> Results are being measured. TODO: add numbers here, such as invoices processed a month and time saved.

## What I learned

- **Don't let the AI guess.** The prompt tells Gemini to write _[unreadable]_ instead of guessing, which is far easier to fix than a confident wrong number.
- **Give the AI context it can use.** Telling it today's date, and that invoices are usually from the last 12 months, helps it read handwritten years correctly (a 6 can look like a 4).
- **Ask "is this even an invoice?" first.** A simple yes/no field stops logos and screenshots from becoming junk rows.
