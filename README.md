# Audit Desk

[![tests](https://github.com/manuarhosen/iso-audit-management/actions/workflows/tests.yml/badge.svg)](https://github.com/manuarhosen/iso-audit-management/actions/workflows/tests.yml) ![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

A small, free page to practise a management system audit from start to finish: **audit plan → schedule → evidence → findings → corrective actions → report**.

![Audit Desk with the training example](screenshot.png)

**Live page:** https://manuarhosen.github.io/iso-audit-management/

## Try it in one minute

1. Open the page and click **Load steel mill example**. It is a four-day training audit of a fictional steel mill.
2. Open **Findings & actions**. Finding F-001 is linked to evidence E-001: a lot was sent out with no final inspection record.
3. Click **Edit** and try to close the finding. The page stops you until the correction, cause, corrective action, proof that it worked, verifier and date are filled in.
4. Open **Report** and print it or save it as a PDF.

## What it checks

- Every finding must point to an evidence record
- A nonconformity cannot be closed with missing follow-up
- One auditor cannot have two sessions at the same time
- Open actions past their due date are marked overdue

## Important

- **Training and practice only.** The example mill, lot and records are made up (DEMO-...).
- Your entries stay in your own browser. They are not encrypted and are not sent anywhere. Use **Export backup** to keep a copy.
- The change log can be edited and is not a formal sign-off. Keep real audit records in your approved system, and never upload them here.
- No text from the ISO standards is included. Use your own copy, in the edition named in your audit agreement.

Run the tests with `node verify.mjs` and `python browser_test.py` (needs Playwright and Chrome).

---
Made by **Manuar Hosen Khan** - QA/QC & QHSE Documentation · [manuarhosen.com](https://manuarhosen.com) · [LinkedIn](https://www.linkedin.com/in/manuarhosen) · MIT licence
