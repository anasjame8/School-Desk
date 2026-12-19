# School/Kindergarten Management: version history

How version numbers work:
- Each approved update adds 0.1 (1.0, 1.1, 1.2 ...).
- A big change (new sign-in system, new database layout) moves to the next whole number (2.0).
- Before an update is applied, the current version is saved as _versions/School-Desk-v<number>.zip, so you can always go back.
- VERSION.txt always holds the current number.

## 1.12 (2026-12-19): install on a PC + automatic backup
- "Install on this PC" button on the sign-in screen and in Setup → Archive (Chrome or Edge). It gives the PC its own app icon, and the app opens without internet. The button hides once the app is installed.
- Automatic backup (admin only, set up on each PC) in Setup → Archive: choose a backup folder once, then pick "Every 12 hours" or "Once a day" (default). The app saves school-backup-auto-YYYY-MM-DD-HHMM.json there by itself and keeps the newest 30. "Back up now" and "Stop automatic backup" buttons are there too.
- If the browser asks again for permission to use the folder (often after a restart), a yellow bar says "Backups are paused" with an "Allow" button. If the folder is gone, the bar asks you to choose it again.
- The app must be open to save. A save that was due while the PC was off happens as soon as the app is opened.
- Browsers that can't use a folder save to Downloads instead.

## 1.11 (2026-12-19)
- The app's name is now "School/Kindergarten Management" (Arabic: إدارة المدرسة/الروضة). "Pride of Samara" was only an example name. A school that already saved its own name in Settings keeps it.
- Fixed the Firebase project name in the settings file and the upload scripts: the real project is "pride-of-samarra" (two r's). The old spelling made uploads fail with "Failed to get Firebase project".
- Database rules for 1.10 published in the Firebase console on 2026-12-19.

## 1.10 (2026-12-19): staff notifications

Files changed: index.html, sw.js.

- Pop-ups: up to 5 show at once. Each stays for 10 seconds, then the next ones follow.
- Click anywhere on the page to clear the pop-ups. Move the mouse over a pop-up to pause its timer. The × button closes one pop-up.
- Bell with a red count, and a list. Filters: All, Unread, Requests, Announcements. "Mark all as read" button. The bell shows the last 60 days (older notices stay in the database).
- Automatic notices:
  - Attendance change request: goes to the admin.
  - Request approved or refused: goes to that teacher.
  - New calendar event: goes to all staff.
  - Leave recorded: goes to that teacher.
  - Low stock: goes to the admin.
  - All notices are stored in English and Arabic.
- Class reminder: 5 minutes before each lesson, for that lesson's teacher. Once per lesson per day. No reminder on a school-day-off, a calendar holiday, or the teacher's leave day. Optional browser alert when the tab is in the background, after "Allow alerts on this device".
- Announcements by the admin:
  - To all staff, to all teachers, to one class's teachers, or to chosen people.
  - Important announcements are pinned.
  - The admin sees "Read by X of N".
- Service-worker cache: school-desk-v1.10.
- Tests: smoke 49/49, v18 23/23, v17 14/14, Claude page 9/9, v1.10 features 87/87.
- Backup of the previous version: _versions/School-Desk-v1.9.zip 

- 2026-12-19 (still 1.9): firestore.rules old-page claim date moved from 24 Dec 2026 to 15 Jan 2027, because the app was not online yet. Old rules file: _versions/rules/firestore.rules.before-2026-12-19

## 1.9 (2026-12-10): security fixes after the security agents' attack test
Files changed: index.html, sw.js, firestore.rules. Found by the security reviewer and a hands-on attack test; every fix re-tested by both (all fixed, no new issues).
- Critical: a teacher (anyone with the school link) could hide a script in the school logo, a child's photo, a pickup photo or a class colour, and it would run on the admin's device and make the teacher an owner device. Now only real images (PNG, JPEG, WebP, GIF) and #colour codes are accepted everywhere.
- Critical: a fake parent page could run a script on the device that opened it. Parent pages now show only numbers, a checked colour and a digits-only WhatsApp number.
- New: a strict Content Security Policy. Only the app's own scripts and the Firebase scripts can run, so even a missed hole cannot run injected code (tested).
- High: a link with a different school key switched the device silently. It now asks "Open a different school?" and keeps your school unless you say yes. A school with no admin PIN no longer opens as admin on a device that did not create it, without asking.
- High: "Keep me signed in" is now off by default for admin and HR (on for teachers), so a stolen or shared PC does not stay signed in as admin.
- High: the 5-wrong-PINs lock now survives a page reload and gets longer each time (30 s, 1 min, 2 min, ...).
- Medium: CSV exports put an apostrophe before cells starting with = + - @, so a child's name cannot run a formula in Excel.
- Rules: the owner list can lose only one device per change; recovery codes are stamped by the server and expire after one year (make a new code after publishing); registration items need a numeric time; the old-page claim date is 24 December 2026.
- Service worker: caches only good files and never stores the school key from the link. Registration inbox imports at most 50 per run. Secret keys are never made without the browser's secure random generator.
- Still open, by design or needing the Firebase console: anyone with the school link can read and change school data and read the PIN hashes (choose the e-mail sign-in 2.0 to close this); spam on the registration form and storage abuse need App Check and a budget alert in the Firebase console.
- Version 1.9, service-worker cache school-desk-v1.9. Tests: smoke 49/49, v1.8 features 23/23, Claude page 9/9, v1.7 features 14/14, CSP and lockout check passed.
- Backup of the previous version: _versions/School-Desk-v1.8.zip

## 1.8 (2026-12-06): reminders to many parents, recovery code, moving to a new school key
Files changed: index.html, sw.js, firestore.rules. Tested by the QA agent (4 bugs found and fixed, re-tested) and reviewed by the security reviewer (no blocking issues; cleanup order fixed).
- Fees: "Send to all (N)" steps through every family that owes this month, one WhatsApp message at a time (Arabic or English). Today: the same for children marked absent today. Brothers and sisters with the same phone get one message listing each child (fees: each amount and the total). Children without a phone are left out and counted.
- Setup > Recovery code (owner devices): make and print a code. If every owner device is lost, typing the code on a new device makes it an owner. A new code cancels the old one; a used code is deleted. Needs the new firestore.rules.
- Setup > Move to a new school key (owner devices): after a leaked link, type MOVE to copy everything to a new secret key, open the new copy, check it, then erase the old copy (the old link then shows an empty school and old PINs stop working there). Give everyone new PINs afterwards.
- firestore.rules: recovery/<code> documents and the rule that lets a device holding the code add only itself to the owner group.
- Version 1.8, service-worker cache school-desk-v1.8. Tests: smoke 49/49, Claude page 9/9, v1.7 features 14/14, v1.8 features 23/23.
- Not yet tried against the real Firebase rules: test the recovery code once after publishing (TEST-PLAN part B).
- Backup of the previous version: _versions/School-Desk-v1.7.zip

## 1.7 (2026-12-06): term report cards and an audit of money and grade changes
Files changed: index.html, sw.js. Tested by the QA agent; the 6 bugs it found were fixed and re-tested.
- Reports > Report card: new periods "Term 1" (1 Aug-31 Jan) and "Term 2" (1 Feb-31 Jul), following the school-year label. Grades use each test's term (tests with no term are left out, as on the Grades screen); attendance uses the term dates.
- New "Card language": same as the app, Arabic, English, or Arabic and English (two pages per child, one shared teacher's note). Print, "Save as PDF" in the print window, and "Download printable file" all follow it. The app's own language is not changed.
- Archive: the activity log is now an audit: filter by money (fees, payments, discounts, salaries, expenses), grades, or children and staff; by who; and by dates. "Download list" gives Excel, PDF or CSV. "Show older changes" loads up to 2000 entries and keeps updating.
- Every grade save is now recorded (before: once per 10 minutes per person).
- Report-card notes load in full again, so school-year notes stay after a reload (bug since 1.3).
- Version 1.7, service-worker cache school-desk-v1.7. Tests: smoke 49/49, Claude page 9/9, new-features test 14/14.
- Backup of the previous version: _versions/School-Desk-v1.6.zip

## 1.6 (2026-12-06): credit, Arabic activity log, bigger controls on phones
Files changed: index.html, sw.js. Checked by the verifier agent after each change.
- Fees: when a child has paid more than the fee (for example after a discount), the list and the payment window show "Credit <amount>".
- Activity log (Archive): who did it and the labels ("school settings", "default fee", fee/discount/salary) are shown in Arabic, in Arabic word order.
- Phones (600px and narrower): the header scrolls away instead of staying fixed, so all buttons, menu tabs, lists, header buttons, theme arrows, date/time/number boxes and toggle buttons are at least 44px, and checkboxes 22px.
- Today view no longer scrolls sideways on very small phones (320px).
- The Claude page now has the full 1.4-1.6 stylesheet (it had only the script changes before).
- Version 1.6, service-worker cache school-desk-v1.6. Smoke test 49/49, Claude page test 9/9.
- Backup of the previous version: _versions/School-Desk-v1.5.zip

## 1.5 (2026-12-06): fixes from the agents' test run
Files changed: index.html, sw.js, SETUP-GUIDE-PIN.txt. Found by the QA tester and the verifier, fixed, then re-tested by them (all fixed).
- Attendance on a date before the loaded school year is now read-only with a note (before, saving could wipe that day's old marks); no Request buttons there; approving a change request for an old date keeps the other children's marks.
- Fee, expense and payroll month lists offer only months that are loaded (before, January could show "Unpaid" for a paid child).
- Reports say when the chosen start date is before the loaded records.
- Setup shows the loading date actually used.
- Grades: a score below 0 or above the maximum is refused, the saved score is kept, and Save is blocked until it is fixed.
- Staff attendance day arrows point the right way in Arabic and are named.
- No "teachers without a linked account" warning in the PIN version.
- Saving a student or a timetable cell says "Saved"; an empty name explains what is missing.
- Phone header back to its 1.3 height (header buttons 36px, page and dialog buttons 44px); focus after saving attendance stays in the page.
- Offline bar adjusts when the screen size changes; Private link window works like a proper dialog (Escape, focus kept inside, focus returns).
- Arabic: one word for offline everywhere; smoother owner-devices text. Guide line updated.
- Version 1.5, service-worker cache school-desk-v1.5. Smoke test 48/48, Claude page test 9/9, QA re-test: all reported bugs fixed.
- Not changed on purpose: overpayment shown after a later discount; English words in the Arabic activity log.
- Backup of the previous version: _versions/School-Desk-v1.4.zip

## 1.4 (2026-12-05): easier to use on phones, in Arabic and with a keyboard
Files changed: index.html, sw.js, SETUP-GUIDE-PIN.txt, TEACHER-INSTRUCTIONS.txt. Not changed: firestore.rules, firebase-config.js. Fixes from the screens, language and accessibility review (_team/REVIEW-v1.3-...md).
- Old PINs: each person with an old PIN now shows an amber "Old PIN – reset" mark instead of a green "PIN set"; the warning text says so.
- Offline bar no longer covers the top of the screen (the page and header move down while it shows).
- Owner devices: Copy button for this device's ID; hint where to find another device's ID; Remove hidden when it is the last owner device; removing asks again on the button and warns when it is this device; wrong IDs show an error under the field.
- Data loading card: three short lines, dates stay left-to-right in Arabic, says "Health log", explains that "Load all years" uses more of the daily limit and how to switch back.
- Diagnostics: version shown on its own; "Works offline on this device: yes/no".
- Arabic wording: "الإعدادات" (the tab's name) in all messages; "لا يوجد إنترنت" for offline; Arabic quote marks.
- "Private link" button moved from a floating chip into Setup > PIN logins, in the current language.
- Staff leave screen: fixed the missing text "noTeachers".
- Attendance: each mark button is read out as e.g. "Absent – <child>"; previous/next-day arrows point the right way in Arabic and are named.
- Keyboard: focus stays on the same button after the screen redraws; modals take focus, keep it inside, and give it back on close; "Skip to content" link.
- Bigger tap targets on phones (44 px); bigger "Keep me signed in" box; Timetable "today" column readable in dark mode; Arabic login screen sets the page language; labels on period times, attendance date and school phone; messages stay 5 seconds; hover zoom respects "reduce motion".
- Guides: setup guide covers 1.3/1.4; teacher instructions add the 6-8 digit PIN and the Offline bar (Arabic and English).
- Version 1.4 (APP_VERSION "1.4"), service-worker cache school-desk-v1.4.
- Tests: smoke test 48 of 48 pass; Claude page test 9 of 9 pass.
- Backup of the previous version: _versions/School-Desk-v1.3.zip

## 1.3 (2026-12-01): fewer Firebase reads
Files changed: index.html, sw.js. Not changed: firestore.rules, firebase-config.js and everything else.
- Finding 5, step 2 (Medium, reads grow every year): payments, expenses and report-card notes now load from February of the school year's start year (6 months before the school year, so the 6-month income/cost chart stays right). Nothing is deleted; older months stay in the database.
- Archive copies (up to 900 KB each) now load only when the Archive tab is opened, not on every app open.
- Backups (download, share, snapshot, reminder) still fetch every year of these collections first.
- Deleting a child also deletes their older payments that are outside the loaded months.
- Setup > Data loading explains both date limits; "Load all years" still shows everything on that device.
- Not changed on purpose: grades (about 300 small records a year, and filtering them safely would need a change to how scores are stored) and salaries (base salaries have no month).
- Version 1.3 shown on the login card and Setup (APP_VERSION "1.3"); service-worker cache school-desk-v1.3.
- Smoke test: 36 of 36 pass (adds: payments load by month, archive loads only on the Archive tab, backup holds an old payment).
- Backup of the previous version: _versions/School-Desk-v1.2.zip

## 1.2 (2026-12-01): safer PINs, owner devices, offline use
Files changed: index.html, firestore.rules, sw.js, SETUP-GUIDE-PIN.txt. Not changed: firebase-config.js, manifest.json, TEACHER-INSTRUCTIONS.txt, DEMO data.
- Finding 1 (High, PINs crackable): PINs are now stored with PBKDF2-SHA256, 600,000 rounds and a 16-byte random salt per PIN (was one SHA-256 with a shared Math.random salt). New PINs must be 6 to 8 digits. Old PINs still work until the admin resets them; Setup shows how many are left, and once none are left old-style hashes are refused. PIN checks compare in constant time and the Sign in button waits while checking. PIN changes write one field instead of the whole meta/auth document.
- Still open (see DECISIONS-NEEDED.md): anyone who has the private school link can still read and change school records and can read the PIN hashes (now far slower to crack, but a 6-digit PIN can still be found with a strong graphics card). This needs the 2.0 sign-in change.
- Finding 1 (rules): meta/auth (the PIN hashes) can only be changed by an owner device once the school has one, so a teacher with the link can no longer replace the admin PIN.
- Finding 2 (High, registration inbox): new owner-device groups (deviceGroups/<random id>). Only owner devices can change the registration form, read its applications or delete them. Parents can still send applications as before.
- Finding 3 (High, parent pages): only owner devices can create, change or delete parent portal pages. Pages and the form made before 1.2 are claimed automatically the first time an owner device signs in (the rules allow this only until the LEGACY_UNTIL date, which the owner sets). Turning the form off now deletes its waiting applications first, so none are left behind.
- New Setup card "Owner devices": shows this device's ID, whether it is an owner device, and lets an owner device add or remove others (up to 10).
- Finding 4 (High, setup not finished): flagged only. firebase-config.js in this folder still has PASTE-API-KEY-HERE / PASTE-APP-ID-HERE; not changed.
- Finding 5 (Medium, reads grow every day): attendance, staff attendance, daily reports, incidents and stock moves now load from 1 August of the current school year. Setup > Data loading > "Load all years" shows older years on that device. Backups (download, share, snapshot, reminder) still fetch every year first. The year rollover refuses to run until all years are loaded, and now stops and reports if some old records could not be cleared.
- Finding 6 (Medium, offline): Firestore offline persistence is on; a brown "Offline" bar shows when the internet is gone; a save made offline no longer hangs (after a short wait it says "Saved on this device, will sync"); the browser warns before closing a tab with unsynced saves; a daily-limit error now has its own message. sw.js caches the Firebase SDK (gstatic) and firebase-config.js, only falls back to index.html for page loads, and shows "A new version is ready" after an update.
- Finding 7 (Medium, hidden errors): 19 empty error handlers (catch blocks and listener callbacks) now record the error (sdLog); Setup > Diagnostics lists the last errors with "Copy report". Catches around browser storage, clipboard and camera stay silent on purpose. Role limits are still enforced only in the screens (see DECISIONS-NEEDED.md).
- Finding 8 (Low): the login screen's esc() now escapes ' like the main one. Smoke test added (tests/smoke.test.js, 34 checks, all passing: sign in, restore demo backup, PIN rules, attendance, fee, backup, offline, Arabic/RTL and theme arrows, owner devices, current-year loading). It uses a stand-in for Firebase, so it does not test the database rules; the rules must be tried in the Firebase Rules Playground or emulator before publishing (see TEST-PLAN.md).
- Finding 10 (Low): service-worker cache name is now school-desk-v1.2. Version shown on the login card and the Setup title; JS constant APP_VERSION = "1.2".
- Backup of the previous version: _versions/School-Desk-v1.1.zip
- Applied to the folder on 2026-12-01 with the owner's approval. Still to do by the owner: publish firestore.rules, fill in firebase-config.js, upload to Netlify, open on the admin PC first.

## 1.1 (2026-11-30): theme switcher fix
- Theme switcher in the header: added a forward arrow (›) next to the back arrow (‹); clicking the theme name now opens the full theme list. Arrows flip correctly in Arabic.
- Backup of the previous version: _versions/School-Desk-v1.0.zip

## 1.0 (2026-11-30): baseline
- Marked as version 1 before the agent teams start work.
- The app as it was on 2026-11-30 (index.html last changed 2026-11-29). index.html fingerprint: b5342eb2a0073a47
- Backup: _versions/School-Desk-v1.0.zip
