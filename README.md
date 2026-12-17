# Task 01: Responsive service booking website

## Project purpose
Beginner-friendly fictional service booking demonstration made from 24 synthetic service records supplied in the task. It is not a real reservation or payment system.

## Files
- `practice-data.csv`: original input transcribed from supplied JSON, unchanged values.
- `data-dictionary.csv`: field meanings and units.
- `data.js`: same input in JavaScript form for easy local use.
- `index.html`: main web page.
- `style.css`: responsive styling.
- `script.js`: filters, sorting, data validation, demo booking dialog.
- `tests.html`: three running browser tests.
- `validation-template.csv`: record real observed tests and screenshot paths.

## Steps
1. Extract ZIP into its own directory.
2. Open `index.html` in Chrome, Edge or Firefox. No installation or server needed because `data.js` is loaded as a local script, not via fetch.
3. Check all 24 services, search, available-slot filter, sorting, and choose-service demo dialog.
4. Resize to phone width and confirm cards stack in one column.
5. Open `tests.html` in a browser to run T01, T02, T03.
6. Enter actual results into `validation-template.csv` under `observed` and `pass_fail`, and save screenshots of the browser to use as evidence. Do not report PASS without running the tests.

## Assumptions
- All records and customer names are fictional. Do not enter real personal information when testing.
- Duration is minutes and must be a positive integer.
- Price must be a finite non-negative number. Currency is *not specified* in user's source, so no currency symbol is assigned.
- `available_slot` is a 24-hour HH:MM time, not a guarantee of actual availability.
- IDs are unique text strings matching SERVICE-0001 shape and preserve leading zeroes.

## Limits
- Demo booking is an on-screen confirmation only; it never saves data, processes payments or reserves a real time slot.
- Data is static in `data.js` (matching `practice-data.csv`); editing CSV alone does not update the website.
- Test spreadsheet initially has empty observed/pass-fail columns intentionally until browser evidence is collected.
- No actual browser compatibility or accessibility audit is claimed.

## Workflow
User-provided synthetic JSON / CSV screenshot -> `practice-data.csv` -> `data.js` -> cards on `index.html` -> three tests -> record observations and screenshots in `validation-template.csv`.
