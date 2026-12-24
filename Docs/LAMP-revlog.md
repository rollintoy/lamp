# LAMP rev log

Newest first. Source of truth: the REVLOG list inside `index.html`; the same text appears in the app (click the version badge).

## LAMP v7 - Brand look, macro layout, cheat sheet, checks
*2026-11-08 (updated 2026-12-24, build 2026-12-24.3)*

- The intro now ends "...to display them."
- Step 4 starts fresh when LAMP is opened again after every switcher file was marked Loaded. It only remembers files that still need loading (for example the evening file), so last time's "Loaded" no longer shows.
- The intro now says what LAMP does in one line: it turns a speaker's outline into lower-thirds and creates the macros the ATEM software uses to show them.
- The "Click here once the lower-thirds look right" button is centered under the list.
- Plainer word: the lower-thirds are now called lower-thirds everywhere, not "slides" (step 2 is Check the lower-thirds, step 3 makes Lower-third pictures, and the buttons, messages, step 4 and the guides match).
- The button under the review now reads "Click here once the lower-thirds look right" and turns into "Lower-thirds checked" when pressed.
- Each step's title is amber until that step is finished, then it goes back to normal text; the step list on the left matches. Step 4 stays plain until the files exist, and during practice.
- Step 2 is tidier: the line-break tip (type | where the line should break) is always visible, Level and Seconds are explained by a small (i) icon in the table headings (hover, click or tap it), and the timing numbers and camera preview are folded under Advanced.
- The Create this week's files button now sits at the bottom of step 3 on every screen size. It used to move to the left column on a computer, away from the steps.
- Smaller wording changes: the intro says speaker instead of pastor and is shorter, "No evening service?" is on its own line, and step 3's three sentences are on three lines.
- New test copy: opened from the /staging/ address, LAMP shows a purple TEST COPY bar and installs as a separate "LAMP TEST" app. Nothing changes in the live copy until a tested build is moved over.
- LAMP now has four steps instead of three. Step 4, Load into the switcher, gives the exact clicks in ATEM Software Control, using that week's real folder and file names, and turns green only when you say you see the buttons. Files that still need loading are remembered if you close LAMP (for example the evening file).
- New "Do this next" line above the main button always says the next thing to do, and warns if a slide or the date was changed after the files were created.
- Practice with a made-up sermon (was Try a sample outline) now saves into a separate Practice folder, never into Sunday's. A yellow bar shows while you are practicing, and the switcher file's name starts with PRACTICE.
- Step 2 is checked off only when you click The slides look right. Create this week's files stays gray until then. The directions for checking are now always visible; point levels, line breaks, Slide timing and the camera-shot preview are under More options.
- Step 1 leads with the two PDF boxes. The shared folder and pasting text are under Other ways to add a sermon, which opens by itself on a computer that already uses a shared folder.
- After the files are created you see a short "Files created" message. The list of files is folded under Details for the media lead; warnings, such as a missing prayer image, stay in plain sight.
- Plainer words throughout: Export is now Create this week's files, Macro is Button, Type is Level (Main / Sub / Third), On air (s) is Seconds, the macro cheat sheet is the button list, the ATEM export folder is the switcher copy, and Resources is Help and printouts. A short introduction says what LAMP does, and one-time setup is marked for the media lead.
- Numbered points (1., 2., 3.) in bold under a sub-point now become their own slides, with buttons such as Pt 2b-1. Before, they were left out with no warning. A number that is out of order is skipped with a warning. Sermons whose main points are 1., 2., 3. work as before.
- Longer on-air times so people can write the point down: each point now gets 6 s + 1.5 s per word, plus 3 s when it ends with a verse reference, kept between 12 and 25 s (was 10 s + 0.8 s per word, 12 to 30 s). Titles stay at 20 s. Short points come off sooner than the old fixed 20 s; nothing stays up longer than 25 s. Typing a number in the On air (s) column still overrides one slide.
- New Slide timing card in the sidebar shows the numbers behind the suggested on-air times. "Use recommended timing" is ticked and the numbers are grayed out; untick it only if you deliberately want your own numbers. Custom numbers are remembered on that computer, the card shows an amber Custom tag and stays open while they are on, and Back to recommended clears them. LAMP-info.txt notes which timing was used.
- One restore now resets the switcher too: LAMP's ATEM file includes the standard Sunday switcher settings (keyers, DSKs, aux outputs, inputs, audio, transitions, media players and cameras) along with this week's stills and macros. In File > Restore leave every section ticked. There is no separate standard file to import first, so Wednesday-night changes can no longer break Sunday's macros. Restore before the service, not during it (it also sets Program and Preview), and don't restore the old standard file after LAMP's, because it replaces this week's macros and stills.
- Verse references stay on one line: when a point is too long for one line, the whole reference, for example (vs. 13-29), moves to the next line instead of splitting.
- New layout: a sidebar on the left stays in view while you scroll. It shows this week's three steps (click one to jump to it), the setup status, the Export button and Resources.
- The banner across the top keeps the church name, L.A.M.P., the acronym and Psalm 119:105, with a larger Calvary logo. What's new, Feedback and Dark mode sit on its right.
- Step 1 folds into one line once both AM and PM are loaded; click Change… to load a different PDF.
- Step 2: the tips fold behind Tips for reviewing. In the review table the # column is gone (the Macro column names each slide), text boxes wrap so long points are no longer cut off, and the previews are larger.
- Step 3: once setup is done it shows one Setup ready row (folder, date, Change folders…) plus the ATEM package checkbox, instead of the full setup boxes.
- Dark mode now uses softer, lighter grays instead of near-black teal. The banner and slide previews keep the church teal.
- On a phone or a narrow window, the sidebar sits above the steps and Export moves to the bottom of step 3.
- Fixed: the Resources links (quick reference, macro matrix, speaker guide) opened another copy of LAMP instead of the PDF. The cause was in sw.js (the offline helper), so upload sw.js along with index.html for this build.
- Setup status colors: amber when setup is needed, red if an Export was stopped by missing setup, green when done (Where to save and the ATEM section). A status pill in the top banner shows it at a glance ("Setup needed: output folder + ATEM export" or "Setup ready") and jumps to what is missing when clicked.
- The "Try a sample outline" button moved up into step 1.
- ATEM section wording: "restore" stays lowercase in sentences (only the File > Restore menu name is capitalized), and "Resources" in the rehearsal sentence is now a link that opens the Resources box at the top.
- The ATEM one-time setup now says what to pick. The box explains the "ATEM export folder" (ATEM: File > Save As with Media Pool and Macros ticked, into a new empty folder), shows what the folder should contain (one .xml file and an ATEM Media Pool folder), and has one button to choose it. "Baseline" wording replaced by "ATEM export" in the app.
- Step 2 instructions are now a short bulleted list, easier to scan.
- Step 3 now starts with a "Where to save" box: choose the output folder (remembered between visits) and the folder date there. The button at the bottom is simply Export; if no folder was chosen it asks for one.
- Step 3, part A is now called "Lower-third slides" (was "Lower-third PNGs").
- Step 3 is renamed "Build this week's files".
- Prayer now sets the Back Wall to Computer 1, like the Projectors (Campus TV stays on Program). The macro matrix, cheat sheet and rehearsal checklist follow automatically.
- Step 3 is now "Build this week's files", split into two separate parts: A, Lower-third slides (with the folder date) and B, ATEM restore package, with one save button underneath for both ("Choose output folder & save").
- Resources now links to the Docs folder on the GitHub site: quick reference (PDF and Word), the service macro matrix and a ready-made speaker guide PDF. These show only when LAMP is opened from the web address, not as a plain file.
- New Resources section near the top (collapsed; click to open) holds the guest speaker guide and the rehearsal checklist, so the steps below are less cluttered. Those buttons moved there from step 1 and the ATEM section.
- Phone layout fixed: the header, its buttons and the slide review table now fit a phone screen (each slide shows as a card), so wording can be checked on a phone. The rehearsal checklist and What's new windows fit too.
- New "What's new" button in the header. It shows a dot when this build has changes you have not seen and tags them NEW. The "Update available" bar now lists what is changing before you approve, and after you click Update now the changes open once automatically. Nothing extra to do when publishing: the list comes from the rev log inside index.html.
- Rehearsal checklist is now on screen: tick each item as you test (progress is remembered), type a name and notes, then Save results (.txt). "Print blank copy" is still there for anyone who wants paper.
- ATEM section simplified: until the baseline is set up, one button reads "One-time setup needed - click here to complete" and opens the folder picker. After that the section shows "Ready" and only a collapsed "Change the ATEM baseline" box (not needed week to week).
- Verse references on the slides now read "vs." instead of "v" (for example, I. God Loves the World (vs. 1-8)). Bold "(vs 7)", "(v7)" or "(verse 7)" in a manuscript all come out as (vs. 7). The speaker guide PDF was regenerated to match.
- Updates in the installed app now wait for approval: it checks for a newer build when it opens and shows an Update available bar; nothing changes until you click Update now (Not now keeps the current build).
- LAMP can now be installed as an app (Chrome: Install LAMP in the address bar) when served from a web address, and then opens offline and updates itself. Opening it as a plain file still works exactly as before.
- Per-slide on-air time: a new "On air (s)" column. LAMP suggests a time from the text length (10 s + 0.8 s per word, between 12 and 30 s; titles 20 s); type a number to override and click auto to go back. The macro, its Description in ATEM and the cheat sheet all use it.
- Each saved service folder now also gets LAMP-info.txt: build, time, sermon, slide and macro range, on-air times, which baseline export was used and what was carried or left out.
- Preview over a camera shot: choose a screenshot of a real camera frame and the slide previews show it behind the lower third. Preview only; never saved into the PNGs. Remembered in this browser.
- Rehearsal checklist (on screen or printed one-page): a list (from the fixed-macro settings) for testing a Restore on a weeknight: what each macro should set, plus extra checks.
- Dark mode: a Dark mode / Light mode button in the header. It follows your computer's setting the first time, then remembers your choice. Printing (cheat sheet, speaker guide) always stays light.
- Prayer image slot corrected: it is slot 29 as ATEM's Media Pool shows it (index 28 in the XML, which counts from 0). Build 2026-11-20.1.
- ATEM package no longer fails when the baseline folder is missing a file its XML mentions: LAMP skips that file (clips with any missing frame are left out), still writes the package and names what was skipped.
- New baseline checks when you save: warns if the folder holds more than one ATEM export, and if no prayer image is found at the prayer still slot.
- Build 2026-11-18.1; the filename now carries the build number.
- PDFs whose bold main points are numbered 1., 2., 3. (no sub-points) now import directly. They show on the slides as I., II., III. like every other sermon, and a bold "(vs 7)" at the end becomes (v7). Used only when the PDF has no Roman-numeral main points.
- Build stamp: the header now shows a build date beside v7 (also on the cheat sheet) so you can tell which copy is deployed.
- New Clear macro (slot 5): a panic button that cuts DSK 1 and DSK 2 off and changes nothing else. Slots 6-9 stay reserved.
- Switcher facts (input names, aux outputs, DSK numbers, prayer still slot, 20-second hold, slot ranges) now live in one LAMP_CONFIG block at the top of the ATEM code, not scattered through it.
- The fixed macros, their descriptions in ATEM and the printed cheat sheet are all generated from one list, so they can no longer disagree.
- Cheat sheet now also lists the fixed macros and the steps the director still does by hand.
- Tagline is now Lower-thirds And Macros for Production, because LAMP writes the fixed service macros too.
- LAMP now writes the five fixed service macros itself into slots 0-4: Reset, Songs, Video, Message, Prayer (slots 5-9 stay reserved). Each one sets everything it cares about, so it works from any starting state. No macro changes a camera.
- Reset/Songs/Video/Message/Prayer set the Projectors, Back Wall and Campus TV outputs and DSK 1/DSK 2 as agreed on the Service Macro Matrix. Video uses a Dip; the others use a Mix.
- Prayer loads the full-screen prayer image from still slot 29 (upload it in ATEM) onto DSK 2 and leaves it up; the next fixed macro (Songs, Message...) turns DSK 2 off, so the prayer slide no longer lingers; the old baseline macros in slots 0-9 are no longer carried over.
- New look: church colors (#033b43, #39afb4, #333333), the Calvary Baptist | Red Bank logo (larger) in the header, and Bebas Neue headings.
- All fonts are now built into the file, so LAMP and the slide graphics work with no internet connection.
- ATEM macro buttons now read Title, Pt 1, Pt 1a, Pt 2a-i (instead of 00, 01, 01a...). File names are unchanged.
- Each macro's Description holds the full text of its lower third, so you can read it in ATEM Software Control before you fire it. Title macros carry the title and scripture reference.
- Macro slots 0-9 are now reserved for the fixed service macros; this week's Title and points start at slot 10 (page 1 holds slots 10-19). Old Point N and DSK2 ON/Off test macros in the baseline become RESERVED stubs.
- New Macro column in the review table shows each slide's button name and slot, plus a note when a service runs onto macro page 2.
- New Print macro cheat sheet button prints a one-page list (slot, button, slide text) for the director.
- New pre-save check warns about empty text, shrunk or over-long slides, slot overflow and an existing dated folder that would be overwritten.
- After saving, a Saved card shows the folder, per-service counts, the ATEM file and the Restore steps.
- New Feedback button (opens an e-mail, or copies the text) and a Try a sample button for training.
- New Print speaker guide button: a one-page handout for guest speakers showing how to format an outline, with real lower-third examples and where to send it (media@calvaryredbank.org).
- Each edited row gets a reset-to-parsed-text link; keyboard focus is clearly visible; the logo is the browser-tab icon.
- Rev log added: click the version badge to see what's new, copy a summary, or view the full history.
- Every section of the code has explanatory comments.

## LAMP v6 - ATEM restore package
*2026-11-08*

- LAMP can now write an ATEM restore package next to the PNGs: an XML macro file plus the stills, ready for File > Restore in ATEM Software Control.
- Stills 0-27 are LAMP's; stills 28+ and all clips are carried over from your baseline untouched.
- Macros 0-5 are reserved (Pre-service, Song Service, Announcements...). Weekly macros start at slot 6 and continue onto page 2 after slot 19.
- Each macro turns DSK 2 off, loads its still, fades DSK 2 on, waits about 20 seconds, then fades it off (safe regardless of the DSK's starting state).
- Unused macro slots are written as stubs so a leftover macro from a longer service can never go on air.

## LAMP pre-v6 - Foundations
*2026-11 (earlier builds)*

- Single-file web app that reads the sermon outline and renders 1920x1080 transparent PNG lower thirds (Montserrat Light on the Green Fade band).
- Reads the speaker's PDF directly (bold points, I./A./i. labels), including Part 2 manuscripts that start at a later Roman numeral (e.g. V).
- Shared folder support: picks up this week's AM and PM manuscripts automatically.
- Title is converted from ALL CAPS to Title Case.
- Editable review table with live previews; output organized as [date]/AM and [date]/PM.
- Church name, acronym (Lower-thirds Automated for Message Points) and Psalm 119:105 in the header.
