# Creative-Talent-Match


Creative Talent Match is a prototype app by Alpha Thinker that helps small businesses, startups and creators find the right designer, video editor, copywriter, UI designer or photographer for a defined project. It matches people using a clear project brief and real work samples, not follower counts or self-claimed titles.

## The problem

Many businesses don't know which creative role they need or how to write a brief. Beginner creators have skills but no clients. Portfolios are hard to compare, and quality is unclear to non-experts. This app tries to make that first step simple.

## Features in this prototype

- **Landing page** explaining what the app does.
- **Brief Builder:** a guided form for goal, audience, deliverables, role, style, language, budget, deadline, style references and usage rights.
- **Rule-based match list:** each creator gets a score out of 100 with a plain-language reason, such as "role fits" or "within budget". This is rule-based scoring, not AI matching.
- **Creator profiles:** 10 fictional demo creators, clearly labelled as demos.
- **Starter challenges:** small tasks that help beginners build a first portfolio piece without clients.
- **Waitlist form** for businesses and creators, with no password field.
- **Safety page** and "Coming soon" notes for features that are not built yet.

## Not included yet

Payments, live chat, public reviews, ID checks, user accounts, a database and AI matching. These are planned for after testing with real creators and small businesses.

## Repository structure

- `ctm/` contains the source files: `index.html`, `style.css` and `app.js`. Open `index.html` in a browser to run the app.
- `creative-talent-match.zip` contains the same three files in one download, ready to use with an HTML-to-Android converter or to copy into an Android Studio WebView project.

## How it works

The app is built with plain HTML, CSS and JavaScript, with no frameworks or external libraries, so it works offline. Pages are switched using hash routing. The brief and waitlist entries are saved only in the browser's local storage on the user's device, and nothing is sent to a server.

## Running as an Android app

Place the three files in `app/src/main/assets/` of an Android Studio project, load `file:///android_asset/index.html` in a WebView, then build the APK.

## Status

Early prototype for testing the idea. All creator profiles are fictional.

## Next steps

Test with 5 to 10 real creators and 5 small businesses, then add authentication, a database and moderation.