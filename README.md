# أكاديمية CMA

Arabic study site for the US CMA exam. Plain HTML, CSS and JavaScript in `site/`. Every push to `main` builds `dist/` and updates GitHub Pages.

- Setup: make the repository public, then Settings, Pages, Source: "GitHub Actions".
- Accounts: a user name and password (`build/account.src.js`), kept in the Firebase project named in `site/config.js`. The database rules are the ones in `build/firestore.rules`, already used by the DipIFR site.
- Question and lesson ids are saved in learners' progress: add new ones at the end, never renumber.
- All questions are original. Do not add text from Gleim, IMA or any other publisher.
- `site/topics.js`: the topics under each unit. `site/bank5.js`: exam-style questions and wording repairs.
- `site/audio/`: narration made once with Supertonic 3 (synthetic voices). `list.js` holds a checksum of each line's text; if a line is edited, the page reads it with the device's voice until it is recorded again.
