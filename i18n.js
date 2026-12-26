(() => {
  'use strict';

  const STORAGE_KEY = 'demoLanguage';

  const DICT = {
    en: {
      // Header
      'brand.sub': 'Application Portfolio & Demo',
      'nav.overview': 'Overview',
      'nav.architecture': 'Architecture',
      'nav.pages': 'Page Walkthrough',
      'nav.setup': 'Structure & Run',
      'nav.cta': 'Open Live App',

      // Hero
      'hero.eyebrow': 'Local-First Windows Desktop & Web App',
      'hero.title1': 'Track Daily Growth.',
      'hero.title2': 'Stay Nudged Every Day.',
      'hero.lead': '<strong>Growth Deck</strong> is a lightweight personal productivity assistant built with <strong>Node.js, Express, SQLite, Vanilla JS</strong>, and native <strong>PowerShell Windows Toast Alerts</strong>. No React bundler, no cloud lock-in — your habits, tasks, growth notices, and daily journal stay 100% private on your PC.',
      'hero.btnLive': 'Open Live App',
      'hero.btnPages': 'View Page-Wise Breakdown',
      'hero.btnToast': 'Preview Alert Animation',
      'carousel.pause': 'Pause',
      'carousel.play': 'Play',
      'carousel.zoom': 'Zoom',

      // Slide captions & thumbs
      'slide.0.route': 'Dashboard',
      'slide.0.title': '01 · Dashboard Command Center',
      'slide.0.sub': 'KPIs, urgent tasks, habit checklist & pinned notices',
      'slide.0.lightbox': 'Unified home view with 4 interactive KPI cards, due/urgent tasks, daily habit checklist, intention banner, and pinned growth notices.',
      'thumb.0': '1. Home',

      'slide.1.route': 'Daily Activity',
      'slide.1.title': '02 · Daily Activity Tracker',
      'slide.1.sub': 'Fast activity logging, energy levels & 7-day bar chart',
      'slide.1.lightbox': 'Inline quick-log form (category, duration, energy level, takeaway), selected-day summary, and 7-day rolling minutes bar chart.',
      'thumb.1': '2. Activity',

      'slide.2.route': 'Growth Notices',
      'slide.2.title': '03 · Growth Notices Board',
      'slide.2.sub': 'Versioned growth notes with stages, tags & pinning',
      'slide.2.lightbox': 'Color-coded notice cards with growth stages (Seed, In Progress, Achieved, Reference), pinning, search, and automatic update snapshots.',
      'thumb.2': '3. Notices',

      'slide.3.route': 'Tasks & Todos',
      'slide.3.title': '04 · Tasks & Todos Manager',
      'slide.3.sub': 'Priorities, recurring routines, reminders & instant search',
      'slide.3.lightbox': 'Filterable task list supporting priority levels, categories, recurring routines, due dates, and scheduled reminder alert timestamps.',
      'thumb.3': '4. Tasks',

      'slide.4.route': 'Habit Streaks',
      'slide.4.title': '05 · Habit Streaks',
      'slide.4.sub': 'Daily micro-habits with streak badges & 7-day bubbles',
      'slide.4.lightbox': 'Daily micro-habit cards featuring custom colors, streak badges, motivational descriptions, and interactive 7-day check grids.',
      'thumb.4': '5. Habits',

      'slide.5.route': 'Goals & Growth',
      'slide.5.title': '06 · Goals & Milestones',
      'slide.5.sub': 'Long-term target dates & interactive progress tracking',
      'slide.5.lightbox': 'Clean workspace for quarterly and long-term milestones with target completion dates and percentage progress tracking.',
      'thumb.5': '6. Goals',

      'slide.6.route': 'Daily Journal',
      'slide.6.title': '07 · Daily Reflection Journal',
      'slide.6.sub': 'Morning focus priming, evening wins & mood selector',
      'slide.6.lightbox': 'Date-indexed split journal for morning focus priorities, evening review wins, and daily mood tracking synced to the Dashboard.',
      'thumb.6': '7. Journal',

      'slide.7.route': 'Alerts & Settings',
      'slide.7.title': '08 · Windows Alerts & Settings',
      'slide.7.sub': 'Daily toast schedule, chime test & Windows auto-start',
      'slide.7.lightbox': 'Daily Windows Toast schedules, synthesized Web Audio chime tester, upcoming task alerts, and Windows auto-start launcher commands.',
      'thumb.7': '8. Alerts',

      // Metrics
      'metric.0.label': 'Dedicated App Views',
      'metric.0.hint': 'Sidebar SPA navigation with live badges',
      'metric.1.label': 'SQLite Data Tables',
      'metric.1.hint': 'Persisted locally in data/tracker.db',
      'metric.2.label': 'Quick Action Modals',
      'metric.2.hint': 'Tasks, habits, goals, notices, history & alerts',
      'metric.3.label': 'Build Steps Required',
      'metric.3.hint': 'Instant vanilla HTML/CSS/JS + Express',

      // Overview
      'overview.kicker': 'Portfolio Introduction',
      'overview.title': 'Why Growth Deck Exists',
      'overview.desc': 'Most habit trackers either hide behind monthly cloud subscriptions or stay silent inside a closed browser tab. Growth Deck solves both by combining a fast local web dashboard with proactive native Windows desktop reminders.',
      'overview.c1.title': '100% Local-First Privacy',
      'overview.c1.desc': 'All tasks, habits, reflections, activity logs, and versioned notices are stored in a single portable SQLite file (<code>data/tracker.db</code>) with zero third-party cloud tracking.',
      'overview.c2.title': 'Proactive Windows Alerts',
      'overview.c2.desc': 'A lightweight PowerShell 5.1 System Tray notifier checks schedules every 30 seconds and triggers native Windows 10/11 Toast alerts — even when the browser window is closed.',
      'overview.c3.title': 'Zero-Bloat Architecture',
      'overview.c3.desc': 'Runs directly on Node.js + Express with vanilla JS and SQLite — no heavy Electron bundle, no React build toolchain, and optional Docker Compose support out of the box.',

      // Architecture
      'arch.title': 'How the System Works Together',
      'arch.sub': 'Animated data & notification flow across the native Windows app stack',
      'arch.pause': 'Pause Flow',
      'arch.play': 'Play Flow',
      'arch.n1.badge': 'Frontend',
      'arch.n1.title': 'Desktop Web UI',
      'arch.n1.desc': 'public/index.html + app.js<br>Chrome/Edge App Window',
      'arch.n2.badge': 'Backend API',
      'arch.n2.title': 'Express Server',
      'arch.n2.desc': 'backend/server.js<br>REST API + 15s Scheduler',
      'arch.n3.badge': 'Storage',
      'arch.n3.title': 'SQLite Database',
      'arch.n3.desc': 'data/tracker.db<br>10 Persistent Tables',
      'arch.n4.badge': 'OS Layer',
      'arch.n4.title': 'Windows Notifier',
      'arch.n4.desc': 'tray-app.ps1 &amp; toast<br>Task Scheduler Auto-Start',

      // Pages section
      'pages.kicker': 'Page-Wise Breakdown',
      'pages.title': 'Every Screen, Captured Live',
      'pages.desc': 'Real 1440&times;900 screenshots captured directly from the running Growth Deck application. Click any screenshot to inspect it full-size in the lightbox viewer, or filter by category below.',
      'filter.all': 'All 9 Pages',
      'filter.daily': 'Daily Tracking',
      'filter.growth': 'Planning & Growth',
      'filter.system': 'Alerts & System',
      'filter.hint': 'Tip: Click any screenshot to zoom & step with arrow keys',
      'zoom.badge': 'Click to Zoom',
      'tag.daily': 'Daily Tracking',
      'tag.growth': 'Planning & Growth',
      'tag.system': 'Alerts & System',

      // Day Planner (New)
      'pp.badge': 'NEW',
      'pp.today': 'Today',
      'pp.monthTitle': 'December 2026',
      'pp.modeSplit': 'Split',
      'pp.modeDay': 'Day',
      'pp.modeMonth': 'Month',
      'pp.quickPlaceholder': 'Quick add a task for this day...',
      'pp.addBtn': '+ Add',
      'pp.previewBadge': 'Interactive Preview',
      'pp.title': 'Day Planner & Calendar',
      'pp.sum': 'A Google Calendar-style workspace that combines an interactive month grid with a 24-hour day timeline so you can time-block tasks, drag to reschedule, and spot busy days instantly.',
      'pp.f1': '<strong>3 View Modes (Split / Day / Month)</strong> — toggle between the side-by-side layout, focused hourly timeline, or expanded month calendar.',
      'pp.f2': '<strong>Interactive Month Grid</strong> with color-coded task chips by category, <code>+N more</code> overflow counts, quick <code>+</code> add button per day, and double-click scheduling.',
      'pp.f3': '<strong>24-Hour Day Timeline &amp; Quick-Add Bar</strong> featuring an All-Day strip, duration picker (30m–2h), clickable hour slots, and a live current-time line.',
      'pp.f4': '<strong>Drag-and-Drop Rescheduling</strong> — drag tasks onto any day cell or hour slot to move due dates and reminders automatically.',
      'pp.note': 'Interactive layout preview — try switching Split, Day, and Month modes above.',

      // Page 1
      'p1.title': 'Dashboard Command Center',
      'p1.sum': 'Your morning-to-evening home screen. Pulls live stats from every module so you can see progress, check urgent tasks, tick off habits, and keep pinned growth notices in view at a glance.',
      'p1.f1': '<strong>4 Interactive KPI Cards</strong> — Tasks Completed, Habits Done Today, Top Habit Streak, and Today\'s Focus Mood; clicking each jumps straight to its page.',
      'p1.f2': '<strong>Due Today &amp; Urgent Tasks</strong> paired with <strong>Today\'s Habit Checklist</strong> for one-click completion without leaving home.',
      'p1.f3': '<strong>Daily Growth Intention Banner</strong> with inline activity count and shortcut to update your reflection journal.',
      'p1.f4': '<strong>Pinned Growth Notices Board</strong> plus top-bar quick actions (<em>New Notice</em>, <em>New Task</em>, <em>Log Activity</em>) and persistent live clock.',
      'p1.note': 'Live capture: 4 KPIs, 2 active tasks, 5 habits, 1 pinned notice visible.',

      // Page 2
      'p2.title': 'Daily Activity Tracker',
      'p2.sum': 'A fast timeline for logging every focused session, workout, study block, or milestone — backed by a 7-day rolling chart so your effort stays measurable.',
      'p2.f1': '<strong>Quick Log Activity Form</strong> capturing title, category (Growth, Learning, Work, Health, Personal), duration (mins), energy level, and optional takeaway.',
      'p2.f2': '<strong>Date Picker Navigation</strong> to review or backfill entries on any calendar day in local time (no UTC drift).',
      'p2.f3': '<strong>Selected Day Summary</strong> calculating total activities, total minutes logged, and your top focus category.',
      'p2.f4': '<strong>7-Day Activity Minutes Bar Chart</strong> powered by pure CSS and <code>/api/activities/weekly-summary</code>.',
      'p2.note': 'Live capture: Ready-to-log state showing Mon–Sun chart and timeline empty state.',

      // Page 3
      'p3.title': 'Growth Notices & Version History',
      'p3.sum': 'A living sticky-note board designed for ideas, weekly plans, and breakthroughs that evolve over time — complete with automatic snapshot versioning.',
      'p3.f1': '<strong>Color-Coded Cards</strong> supporting 6 accents, custom comma-separated tags, and one-click pinning to the Dashboard.',
      'p3.f2': '<strong>Growth Stage Lifecycle</strong>: move notes from <em>Seed Idea</em> &rarr; <em>In Progress</em> &rarr; <em>Achieved</em> or <em>Reference</em>.',
      'p3.f3': '<strong>Automatic Update History</strong>: every edit writes a snapshot plus optional change summary to <code>notice_history</code>, viewable in a chronological modal.',
      'p3.f4': '<strong>Instant Filtering</strong> by Pinned Only, Category, Stage, or live search across titles, content, and tags.',
      'p3.note': 'Live capture: 3 notices displayed across In Progress, Seed, and Reference stages.',

      // Page 4
      'p4.title': 'Tasks & Todos Manager',
      'p4.sum': 'Full task management with priorities, due dates, recurring schedules, and exact reminder alert timestamps wired straight into the in-app alert engine.',
      'p4.f1': '<strong>Status Tabs &amp; Multi-Filters</strong> — switch between All, Pending, and Completed while filtering by category, priority, or keyword search.',
      'p4.f2': '<strong>Priority Levels</strong> — Urgent, High, Normal, and Low with color-coded visual cues.',
      'p4.f3': '<strong>Due Date &amp; Reminder Time</strong> fields via native <code>datetime-local</code> inputs so tasks appear in Upcoming Task Alerts.',
      'p4.f4': '<strong>Recurring Routines</strong> — configure tasks to repeat daily or weekly without manual re-entry.',
      'p4.note': 'Live capture: Filter toolbar and 2 pending tasks shown with quick actions.',

      // Page 5
      'p5.title': 'Habit Streaks',
      'p5.sum': 'Turn small daily routines into lasting momentum with color-themed habit cards, automatic consecutive-day streak calculations, and 7-day visual check grids.',
      'p5.f1': '<strong>Custom Habit Builder</strong> with name, motivational description ("why it matters"), category, and 5 accent themes.',
      'p5.f2': '<strong>7-Day Check Bubbles</strong> displaying done vs. missed days with a highlighted ring for today.',
      'p5.f3': '<strong>Automatic Streak Counter</strong> calculated from the normalized <code>habit_logs</code> table (unique per habit &amp; date).',
      'p5.f4': '<strong>Starter Habits Pre-Seeded</strong> — Morning Focus, Deep Work, Exercise, Reading, and Evening Reflection ready on first launch.',
      'p5.note': 'Live capture: 5 daily habit cards with 7-day history grids and toggle buttons.',

      // Page 6
      'p6.title': 'Goals & Long-Term Milestones',
      'p6.sum': 'Step back from daily checklists and track quarterly objectives and big life milestones with target dates and smooth progress sliders.',
      'p6.f1': '<strong>Target Completion Dates</strong> keep long-horizon projects anchored to clear deadlines.',
      'p6.f2': '<strong>Percentage Progress Indicators</strong> (0–100%) update dynamically as milestones move forward.',
      'p6.f3': '<strong>Status &amp; Milestones Schema</strong> stored in SQLite (<code>goals</code> table) ready for structured goal reviews.',
      'p6.f4': '<strong>Clean Two-Column Card Grid</strong> with an inviting empty state when you\'re ready to set your first goal.',
      'p6.note': 'Live capture: Clean empty state ready for adding long-term goals via modal.',

      // Page 7
      'p7.title': 'Daily Reflection & Micro-Journal',
      'p7.sum': 'A distraction-free split-panel journal that helps you prime your morning priorities and wind down by capturing evening wins and mood trends.',
      'p7.f1': '<strong>Morning Focus &amp; Priorities</strong> textarea to define the 1–3 outcomes that make today a win — previewed right on the Dashboard banner.',
      'p7.f2': '<strong>Evening Review &amp; Wins</strong> panel to document lessons learned, gratitude, and accomplishments.',
      'p7.f3': '<strong>One-Click Mood Selector</strong> (Great, Good, Neutral, Challenging) synced directly with the Dashboard mood card.',
      'p7.f4': '<strong>Date-Indexed Persistence</strong> — browse or update any past date\'s entry uniquely keyed by date in SQLite.',
      'p7.note': 'Live capture: Split morning/evening journal view with mood buttons selected.',

      // Page 8
      'p8.title': 'Daily Windows Alerts & Settings',
      'p8.sum': 'Control the heartbeat of Growth Deck — configure recurring Windows Toast schedules, test audio chimes, review upcoming task alarms, and enable auto-start.',
      'p8.f1': '<strong>Daily Notification Schedule Table</strong> with custom labels, 24-hour times, repeat modes (Every Day, Weekdays, Weekends), and enable/edit/delete controls.',
      'p8.f2': '<strong>Once-Per-Day Smart Firing</strong> — tracked via <code>last_sent_date</code> in SQLite and checked every 30s by the Windows System Tray Notifier (plus a 15s server backup loop).',
      'p8.f3': '<strong>One-Click Test Alert &amp; Web Audio Chime</strong> — plays synthesized G5/C6 chime tones and triggers a real Windows 10/11 Toast notification.',
      'p8.f4': '<strong>Windows Auto-Start Guide</strong> showing one-command launchers (<code>Launch-Growth-Tracker.bat</code>, <code>Install-AutoStart.bat</code>, <code>Uninstall-AutoStart.bat</code>).',
      'p8.note': 'Live capture: 3 active daily schedules, sound chime toggle, and upcoming task alerts.',

      // Setup section
      'setup.kicker': 'Project Blueprint',
      'setup.title': 'Folder Layout & Quick Start',
      'setup.desc': 'Designed to stay readable and hackable: edit HTML/JS, refresh the browser, and keep every byte of data locally.',
      'setup.treeTitle': 'Repository Structure',
      'setup.runTitle': 'Run Growth Deck Locally',
      'setup.s1.title': 'Launch Native Windows App (Recommended)',
      'setup.s1.desc': 'Starts Express on port 3000, the tray notifier, and opens Growth Deck in dedicated app mode.',
      'setup.s2.title': 'Enable Daily Auto-Start After Reboot',
      'setup.s2.desc': 'Adds a silent Startup shortcut plus a daily Task Scheduler check at 08:55 AM.',
      'setup.s3.title': 'Web-Only or Optional Docker Mode',
      'setup.s3.desc': 'Runs at localhost:3000 (Node) or localhost:5000 (Docker Compose, data volume mounted).',
      'setup.s4.title': 'Stop Background Services Anytime',
      'setup.s4.desc': 'Cleanly shuts down the Node server and Windows system tray process.',

      // Footer, Toast & Lightbox
      'footer.left': '<strong style="color: var(--text-primary);">Growth Deck</strong> — Personal Activity &amp; Growth Notices Portfolio Demo',
      'footer.right': 'Live App: <a href="https://grow-desk.vercel.app/" target="_blank" rel="noopener noreferrer" style="color: var(--indigo-bright);"><code>https://grow-desk.vercel.app/</code></a> &nbsp;&middot;&nbsp; Built with Node.js, Express, SQLite, Vanilla JS &amp; PowerShell',
      'toast.title': 'Growth Deck: Evening Growth Review',
      'toast.body': "Time to log today's activities, check off habits, and update your growth notice board! (Demo preview)",
      'lightbox.prev': '← Prev',
      'lightbox.next': 'Next →'
    },

    hinglish: {
      // Header
      'brand.sub': 'Application Portfolio aur Demo',
      'nav.overview': 'Overview',
      'nav.architecture': 'Architecture',
      'nav.pages': 'Har Page Ka Tour',
      'nav.setup': 'Structure aur Run',
      'nav.cta': 'Live App Kholo',

      // Hero
      'hero.eyebrow': 'Local-First Windows Desktop aur Web App',
      'hero.title1': 'Roz Ki Growth Track Karo.',
      'hero.title2': 'Har Din Reminder Pao.',
      'hero.lead': '<strong>Growth Deck</strong> ek lightweight personal productivity assistant hai jo <strong>Node.js, Express, SQLite, Vanilla JS</strong>, aur native <strong>PowerShell Windows Toast Alerts</strong> se bana hai. Koi React bundler nahi, koi cloud lock-in nahi — aapki habits, tasks, growth notices aur diary 100% aapke PC pe private rehte hain.',
      'hero.btnLive': 'Live App Kholo',
      'hero.btnPages': 'Page-Wise Breakdown Dekho',
      'hero.btnToast': 'Alert Animation Preview',
      'carousel.pause': 'Roko',
      'carousel.play': 'Chalao',
      'carousel.zoom': 'Zoom',

      // Slide captions & thumbs
      'slide.0.route': 'Dashboard',
      'slide.0.title': '01 · Dashboard Command Center',
      'slide.0.sub': 'KPIs, zaroori tasks, habit list aur pinned notes',
      'slide.0.lightbox': 'Ek hi home view mein 4 interactive KPI cards, zaroori tasks, aaj ki habit checklist, intention banner aur pinned growth notices.',
      'thumb.0': '1. Home',

      'slide.1.route': 'Roz Ki Activity',
      'slide.1.title': '02 · Roz Ki Activity Tracker',
      'slide.1.sub': 'Jaldi activity log karo, energy level aur 7-day bar chart',
      'slide.1.lightbox': 'Quick-log form (category, duration, energy level, seekh), din ka summary aur 7-day rolling minutes bar chart.',
      'thumb.1': '2. Activity',

      'slide.2.route': 'Growth Notes',
      'slide.2.title': '03 · Growth Notes Board',
      'slide.2.sub': 'Versioned growth notes stages, tags aur pinning ke saath',
      'slide.2.lightbox': 'Color-coded notice cards growth stages (Idea, Chal Raha Hai, Poora Hua, Reference), pinning, search aur automatic update history ke saath.',
      'thumb.2': '3. Notes',

      'slide.3.route': 'Kaam & Tasks',
      'slide.3.title': '04 · Kaam & Tasks Manager',
      'slide.3.sub': 'Priorities, repeat routines, reminders aur instant search',
      'slide.3.lightbox': 'Filterable task list priority levels, categories, repeat routines, due dates aur reminder alert times ke saath.',
      'thumb.3': '4. Tasks',

      'slide.4.route': 'Aadat Streaks',
      'slide.4.title': '05 · Aadat Streaks',
      'slide.4.sub': 'Daily micro-habits streak badges aur 7-day bubbles ke saath',
      'slide.4.lightbox': 'Daily habit cards custom colors, streak badges, motivational detail aur interactive 7-day check grids ke saath.',
      'thumb.4': '5. Aadatein',

      'slide.5.route': 'Goals & Tarakki',
      'slide.5.title': '06 · Goals aur Milestones',
      'slide.5.sub': 'Long-term target dates aur progress tracking bar',
      'slide.5.lightbox': 'Quarterly aur long-term milestones ke liye clean workspace target dates aur percentage progress bar ke saath.',
      'thumb.5': '6. Goals',

      'slide.6.route': 'Rozana Diary',
      'slide.6.title': '07 · Rozana Reflection Diary',
      'slide.6.sub': 'Subah ka focus, shaam ki jeet aur mood selector',
      'slide.6.lightbox': 'Date-indexed split diary subah ke focus priorities, shaam ki jeet aur daily mood tracking ke liye (Dashboard se synced).',
      'thumb.6': '7. Diary',

      'slide.7.route': 'Alerts & Settings',
      'slide.7.title': '08 · Windows Alerts aur Settings',
      'slide.7.sub': 'Daily toast schedule, chime test aur Windows auto-start',
      'slide.7.lightbox': 'Daily Windows Toast schedules, Web Audio chime tester, upcoming task alerts aur Windows auto-start commands.',
      'thumb.7': '8. Alerts',

      // Metrics
      'metric.0.label': 'Dedicated App Pages',
      'metric.0.hint': 'Sidebar SPA navigation live badges ke saath',
      'metric.1.label': 'SQLite Data Tables',
      'metric.1.hint': 'Locally save hota hai data/tracker.db mein',
      'metric.2.label': 'Quick Action Modals',
      'metric.2.hint': 'Tasks, habits, goals, notes, history aur alerts',
      'metric.3.label': 'Build Steps Ki Zaroorat',
      'metric.3.hint': 'Seedha vanilla HTML/CSS/JS + Express',

      // Overview
      'overview.kicker': 'Portfolio Introduction',
      'overview.title': 'Growth Deck Kyun Banaya Gaya',
      'overview.desc': 'Zyadatar habit trackers ya toh monthly cloud subscription maangte hain ya closed browser tab mein chup rehte hain. Growth Deck dono solve karta hai — fast local web dashboard aur proactive Windows desktop reminders ek saath.',
      'overview.c1.title': '100% Local-First Privacy',
      'overview.c1.desc': 'Saare tasks, habits, diary, activity logs aur versioned notices ek single portable SQLite file (<code>data/tracker.db</code>) mein rehte hain — bina kisi cloud tracking ke.',
      'overview.c2.title': 'Proactive Windows Alerts',
      'overview.c2.desc': 'Lightweight PowerShell 5.1 System Tray notifier har 30 second mein schedule check karta hai aur native Windows 10/11 Toast alert bhejta hai — browser band ho tab bhi.',
      'overview.c3.title': 'Zero-Bloat Architecture',
      'overview.c3.desc': 'Seedha Node.js + Express, vanilla JS aur SQLite par chalta hai — koi heavy Electron bundle nahi, koi React build toolchain nahi, aur Docker Compose bhi ready hai.',

      // Architecture
      'arch.title': 'Poora System Kaise Kaam Karta Hai',
      'arch.sub': 'Native Windows app stack ke beech animated data aur notification flow',
      'arch.pause': 'Flow Roko',
      'arch.play': 'Flow Chalao',
      'arch.n1.badge': 'Frontend',
      'arch.n1.title': 'Desktop Web UI',
      'arch.n1.desc': 'public/index.html + app.js<br>Chrome/Edge App Window',
      'arch.n2.badge': 'Backend API',
      'arch.n2.title': 'Express Server',
      'arch.n2.desc': 'backend/server.js<br>REST API + 15s Scheduler',
      'arch.n3.badge': 'Storage',
      'arch.n3.title': 'SQLite Database',
      'arch.n3.desc': 'data/tracker.db<br>10 Persistent Tables',
      'arch.n4.badge': 'OS Layer',
      'arch.n4.title': 'Windows Notifier',
      'arch.n4.desc': 'tray-app.ps1 &amp; toast<br>Task Scheduler Auto-Start',

      // Pages section
      'pages.kicker': 'Page-Wise Breakdown',
      'pages.title': 'Har Screen, Live Capture Ki Hui',
      'pages.desc': 'Running Growth Deck app se liye gaye real 1440&times;900 screenshots. Kisi bhi screenshot par click karke lightbox mein full-size dekho, ya neeche category se filter karo.',
      'filter.all': 'Saare 9 Pages',
      'filter.daily': 'Daily Tracking',
      'filter.growth': 'Planning aur Growth',
      'filter.system': 'Alerts aur System',
      'filter.hint': 'Tip: Zoom karne ke liye screenshot click karo aur arrow keys se aage-peeche dekho',
      'zoom.badge': 'Zoom Karo',
      'tag.daily': 'Daily Tracking',
      'tag.growth': 'Planning aur Growth',
      'tag.system': 'Alerts aur System',

      // Day Planner (New)
      'pp.badge': 'NAYA',
      'pp.today': 'Aaj',
      'pp.monthTitle': 'December 2026',
      'pp.modeSplit': 'Split',
      'pp.modeDay': 'Din',
      'pp.modeMonth': 'Mahina',
      'pp.quickPlaceholder': 'Is din ke liye jaldi task jodo...',
      'pp.addBtn': '+ Jodo',
      'pp.previewBadge': 'Interactive Preview',
      'pp.title': 'Day Planner aur Calendar',
      'pp.sum': 'Google Calendar jaisa workspace jo interactive month grid aur 24-hour day timeline ko jodta hai — tasks time-block karo, drag karke reschedule karo, aur busy days turant dekho.',
      'pp.f1': '<strong>3 View Modes (Split / Din / Mahina)</strong> — side-by-side layout, focused hourly timeline, ya full month calendar ke beech switch karo.',
      'pp.f2': '<strong>Interactive Month Grid</strong> — category colors wale task chips, <code>+N more</code> overflow count, har din pe quick <code>+</code> button, aur double-click scheduling.',
      'pp.f3': '<strong>24-Hour Day Timeline aur Quick-Add Bar</strong> — All-Day strip, duration picker (30m–2h), clickable hour slots, aur live current-time line.',
      'pp.f4': '<strong>Drag-and-Drop Rescheduling</strong> — kisi bhi task ko drag karke naye din ya hour slot pe drop karo, due date aur reminder apne aap update ho jayenge.',
      'pp.note': 'Interactive layout preview — upar Split, Din aur Mahina modes switch karke dekho.',

      // Page 1
      'p1.title': 'Dashboard Command Center',
      'p1.sum': 'Subah se shaam tak ka home screen. Har module se live stats dikhata hai taaki aap progress, zaroori tasks, habits aur pinned growth notes ek nazar mein dekh sako.',
      'p1.f1': '<strong>4 Interactive KPI Cards</strong> — Poore Hue Tasks, Aaj Ki Aadatein, Sabse Badi Streak, aur Aaj Ka Mood; har card click karke uske page pe le jata hai.',
      'p1.f2': '<strong>Aaj Ke Zaroori Tasks</strong> aur <strong>Aaj Ki Habit List</strong> saath mein, taaki bina page badle ek click mein done mark kar sako.',
      'p1.f3': '<strong>Daily Growth Intention Banner</strong> live activity count aur diary update shortcut ke saath.',
      'p1.f4': '<strong>Pinned Growth Notes Board</strong> plus top-bar quick buttons (<em>Naya Notice</em>, <em>Naya Task</em>, <em>Activity Likho</em>) aur live clock.',
      'p1.note': 'Live capture: 4 KPIs, 2 active tasks, 5 habits, 1 pinned notice dikh raha hai.',

      // Page 2
      'p2.title': 'Roz Ki Activity Tracker',
      'p2.sum': 'Har focus session, workout, study block ya milestone log karne ka fast timeline — 7-day rolling chart ke saath taaki aapki mehnat clearly dikhe.',
      'p2.f1': '<strong>Quick Log Activity Form</strong> — title, category (Growth, Seekhna, Kaam, Sehat, Personal), duration (min), energy level aur optional takeaway.',
      'p2.f2': '<strong>Date Picker Navigation</strong> se kisi bhi din ki entries local timezone mein check ya add karo.',
      'p2.f3': '<strong>Din Ka Summary</strong> — total activities, kul minutes aur top focus category automatically calculate hoti hai.',
      'p2.f4': '<strong>7-Day Activity Minutes Bar Chart</strong> pure CSS aur <code>/api/activities/weekly-summary</code> se powered hai.',
      'p2.note': 'Live capture: Ready-to-log state Mon–Sun chart aur timeline empty state ke saath.',

      // Page 3
      'p3.title': 'Growth Notes aur Version History',
      'p3.sum': 'Ideas, weekly plans aur breakthroughs ke liye living sticky-note board — automatic snapshot version history ke saath.',
      'p3.f1': '<strong>Color-Coded Cards</strong> 6 accents, custom comma-separated tags aur Dashboard pinning ke saath.',
      'p3.f2': '<strong>Growth Stage Lifecycle</strong>: notes ko <em>Naya Idea</em> &rarr; <em>Chal Raha Hai</em> &rarr; <em>Poora Hua</em> ya <em>Reference</em> mein move karo.',
      'p3.f3': '<strong>Automatic Update History</strong>: har edit pe ek snapshot aur optional summary <code>notice_history</code> mein save hota hai.',
      'p3.f4': '<strong>Instant Filtering</strong> — Sirf Pinned, Category, Stage, ya live keyword search se turant dhundo.',
      'p3.note': 'Live capture: 3 notices In Progress, Seed aur Reference stages mein dikh rahe hain.',

      // Page 4
      'p4.title': 'Kaam & Tasks Manager',
      'p4.sum': 'Priorities, due dates, repeat routines aur exact reminder times ke saath poora task management — seedha alert engine se juda hua.',
      'p4.f1': '<strong>Status Tabs aur Multi-Filters</strong> — Saare, Baaki aur Poore Hue ke beech switch karo; category, priority ya search se filter karo.',
      'p4.f2': '<strong>Priority Levels</strong> — Zaroori (Urgent), High, Normal aur Low color-coded badges ke saath.',
      'p4.f3': '<strong>Due Date aur Reminder Time</strong> native <code>datetime-local</code> inputs se taaki tasks Upcoming Alerts mein dikhein.',
      'p4.f4': '<strong>Repeat Routines</strong> — tasks ko roz ya weekly repeat karne ka option bina dubara likhe.',
      'p4.note': 'Live capture: Filter toolbar aur 2 pending tasks quick actions ke saath.',

      // Page 5
      'p5.title': 'Aadat Streaks',
      'p5.sum': 'Chhoti roz ki aadaton ko strong momentum mein badlo — color-themed habit cards, automatic streak calculation aur 7-day visual grids ke saath.',
      'p5.f1': '<strong>Custom Habit Builder</strong> — naam, motivational reason ("kyun zaroori hai"), category aur 5 color themes.',
      'p5.f2': '<strong>7-Day Check Bubbles</strong> done vs. missed days dikhate hain aur aaj ke din par highlight ring hoti hai.',
      'p5.f3': '<strong>Automatic Streak Counter</strong> normalized <code>habit_logs</code> table se calculate hota hai.',
      'p5.f4': '<strong>Starter Habits Pre-Seeded</strong> — Morning Focus, Deep Work, Exercise, Reading aur Evening Reflection pehle se ready.',
      'p5.note': 'Live capture: 5 daily habit cards 7-day history grids aur toggle buttons ke saath.',

      // Page 6
      'p6.title': 'Goals aur Long-Term Milestones',
      'p6.sum': 'Daily checklists se upar uthkar quarterly goals aur bade milestones ko target dates aur smooth progress sliders se track karo.',
      'p6.f1': '<strong>Target Completion Dates</strong> long-term projects ko clear deadline se jod kar rakhti hain.',
      'p6.f2': '<strong>Percentage Progress Indicators</strong> (0–100%) jaise-jaise milestones aage badhte hain update hote hain.',
      'p6.f3': '<strong>Status aur Milestones Schema</strong> SQLite (<code>goals</code> table) mein safely store hota hai.',
      'p6.f4': '<strong>Clean Two-Column Grid</strong> jab aap pehla goal add karne ke liye ready ho.',
      'p6.note': 'Live capture: Clean empty state modal se naya goal add karne ke liye ready.',

      // Page 7
      'p7.title': 'Rozana Reflection aur Diary',
      'p7.sum': 'Distraction-free split-panel diary jahan subah ki priorities set karo aur shaam ko apni jeet aur mood note karo.',
      'p7.f1': '<strong>Subah Ka Focus aur Priorities</strong> — din ki 1–3 main baatein likho jo Dashboard banner par bhi dikhti hain.',
      'p7.f2': '<strong>Shaam Ka Review aur Jeet</strong> — aaj kya achha hua, kya seekha, sab save karo.',
      'p7.f3': '<strong>One-Click Mood Selector</strong> (Zabardast, Achha, Normal, Mushkil) seedha Dashboard mood card se synced.',
      'p7.f4': '<strong>Date-Indexed Persistence</strong> — purani kisi bhi date ki entry kholkar padho ya update karo.',
      'p7.note': 'Live capture: Split morning/evening diary view mood selector buttons ke saath.',

      // Page 8
      'p8.title': 'Daily Windows Alerts aur Settings',
      'p8.sum': 'Growth Deck ka engine control karo — daily Windows Toast schedules banao, chime test karo, upcoming alarms dekho aur auto-start chalu karo.',
      'p8.f1': '<strong>Daily Notification Schedule Table</strong> — custom label, 24h time, repeat mode (Roz, Weekdays, Weekends) aur enable/edit/delete controls.',
      'p8.f2': '<strong>Din Mein Sirf Ek Baar Smart Alert</strong> — <code>last_sent_date</code> se track hota hai aur har 30s mein Windows Tray Notifier check karta hai (plus 15s server backup).',
      'p8.f3': '<strong>One-Click Test Alert aur Audio Chime</strong> — G5/C6 chime bajata hai aur real Windows 10/11 Toast alert bhejta hai.',
      'p8.f4': '<strong>Windows Auto-Start Guide</strong> — simple launchers (<code>Launch-Growth-Tracker.bat</code>, <code>Install-AutoStart.bat</code>, <code>Uninstall-AutoStart.bat</code>).',
      'p8.note': 'Live capture: 3 active daily schedules, sound toggle aur upcoming task alerts.',

      // Setup section
      'setup.kicker': 'Project Blueprint',
      'setup.title': 'Folder Layout aur Quick Start',
      'setup.desc': 'Bilkul readable aur hackable rakha gaya hai: HTML/JS edit karo, refresh karo, aur saara data locally safe rakho.',
      'setup.treeTitle': 'Repository Structure',
      'setup.runTitle': 'Growth Deck Locally Chalao',
      'setup.s1.title': 'Native Windows App Chalao (Recommended)',
      'setup.s1.desc': 'Port 3000 par Express, tray notifier aur dedicated app window start karta hai.',
      'setup.s2.title': 'Reboot Pe Auto-Start Chalu Karo',
      'setup.s2.desc': 'Silent Startup shortcut aur subah 08:55 AM ka Task Scheduler check add karta hai.',
      'setup.s3.title': 'Sirf Web Ya Optional Docker Mode',
      'setup.s3.desc': 'localhost:3000 (Node) ya localhost:5000 (Docker Compose, data volume mounted) par chalta hai.',
      'setup.s4.title': 'Background Services Kabhi Bhi Band Karo',
      'setup.s4.desc': 'Node server aur Windows system tray process ko cleanly band karta hai.',

      // Footer, Toast & Lightbox
      'footer.left': '<strong style="color: var(--text-primary);">Growth Deck</strong> — Personal Activity aur Growth Notices Portfolio Demo',
      'footer.right': 'Live App: <a href="https://grow-desk.vercel.app/" target="_blank" rel="noopener noreferrer" style="color: var(--indigo-bright);"><code>https://grow-desk.vercel.app/</code></a> &nbsp;&middot;&nbsp; Node.js, Express, SQLite, Vanilla JS &amp; PowerShell se bana',
      'toast.title': 'Growth Deck: Shaam Ka Growth Review',
      'toast.body': 'Aaj ki activities log karne, habits check karne aur growth notes update karne ka time ho gaya! (Demo preview)',
      'lightbox.prev': '← Pichla',
      'lightbox.next': 'Agla →'
    }
  };

  let currentDemoLang = 'en';
  try {
    currentDemoLang = localStorage.getItem(STORAGE_KEY) === 'hinglish' ? 'hinglish' : 'en';
  } catch {
    currentDemoLang = 'en';
  }

  function dt(key) {
    const langDict = DICT[currentDemoLang] || DICT.en;
    return langDict[key] !== undefined ? langDict[key] : (DICT.en[key] !== undefined ? DICT.en[key] : key);
  }

  function updateButtons() {
    const enBtn = document.getElementById('demoLangEn');
    const hiBtn = document.getElementById('demoLangHinglish');
    if (!enBtn || !hiBtn) return;
    const isEn = currentDemoLang === 'en';
    enBtn.classList.toggle('is-active', isEn);
    hiBtn.classList.toggle('is-active', !isEn);
    enBtn.setAttribute('aria-pressed', String(isEn));
    hiBtn.setAttribute('aria-pressed', String(!isEn));
  }

  function applyTextNodes() {
    document.documentElement.lang = currentDemoLang === 'hinglish' ? 'hi-Latn' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = dt(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = dt(el.getAttribute('data-i18n-html'));
    });
    updateButtons();
  }

  function setDemoLanguage(lang) {
    currentDemoLang = lang === 'hinglish' ? 'hinglish' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, currentDemoLang);
    } catch {
      // ignore storage errors
    }
    applyTextNodes();
    window.dispatchEvent(new CustomEvent('demolanguagechange', { detail: { lang: currentDemoLang } }));
  }

  window.demoI18n = {
    t: dt,
    getLang: () => currentDemoLang,
    setLang: setDemoLanguage,
    apply: applyTextNodes
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('demoLangEn')?.addEventListener('click', () => setDemoLanguage('en'));
    document.getElementById('demoLangHinglish')?.addEventListener('click', () => setDemoLanguage('hinglish'));
    applyTextNodes();
  });
})();
