# Contributing to TypeRush

## Welcome and introduction

Thanks for helping with TypeRush in the JIT ACM 15 Days Dev Challenge 2026. New features, small fixes, design changes, testing and documentation are welcome. You can contribute multiple improvements and suggest ideas beyond the table.

## Understanding the project

For anyone practicing for a typing assessment, a familiar passage can hide small mistakes. TypeRush draws from thirty short English passages on topics from programming to nature. A learner can repeat the same material to practice accuracy or request unfamiliar text to see how their pace changes. The final screen separates speed from precision so a fast round with many errors is easy to recognize.

Keep elapsed time independent of how often the screen redraws. Start with the [current behavior](README.md#user-instructions) and the [core functions](README.md#core-functions). Try the interactions in a browser before making changes.

## Contribution opportunities

Difficulty is a guide to the expected work. Suggested paths are relative to `TypeRush/`. Each outcome describes something a reviewer should be able to observe.

| Contribution | Description | Expected outcome | Suggested files | Difficulty |
| --- | --- | --- | --- | --- |
| Real-time character highlighting | Mark matched and mismatched positions | Correcting a letter removes its error mark | index.html, style.css, script.js | Intermediate |
| Real-time WPM calculation | Display a provisional speed during typing | The estimate agrees with the final formula | index.html, script.js | Beginner |
| Multiple time durations | Offer shorter and longer rounds | Restart honors the selected length | index.html, script.js | Beginner |
| Easy, medium and hard difficulty | Group passages by vocabulary and punctuation | A new passage respects the chosen level | paragraphs.js, script.js | Intermediate |
| Custom paragraph creation | Accept pasted practice text | Blank passages cannot start a test | index.html, style.css, script.js | Intermediate |
| Programming code typing mode | Preserve indentation in code samples | Spaces count consistently in the result | paragraphs.js, script.js | Intermediate |
| Numbers typing mode | Add sequences of digits | Leading zeroes remain visible | paragraphs.js, script.js | Beginner |
| Special character typing mode | Include punctuation drills | Matching symbols count as correct | paragraphs.js, script.js | Beginner |
| Multiple language support | Support composed characters and input methods | Composition does not prematurely finish a test | paragraphs.js, script.js | Advanced |
| Virtual keyboard visualization | Draw a keyboard with active keys | Highlights clear when keys are released | index.html, style.css, script.js | Intermediate |
| Incorrect key identification | Summarize frequent substitutions | Learners can identify troublesome letter pairs | index.html, script.js | Intermediate |
| Detailed keystroke analysis | Record event timing with explicit consent | Results distinguish pauses from steady typing | index.html, script.js | Advanced |
| Backspace statistics | Count deletion presses separately | Restart clears the count | index.html, script.js | Beginner |
| Typing consistency measurement | Compare speed across short intervals | A slow interval can be located after the test | index.html, script.js | Intermediate |
| Personal best records | Track high scores by duration | Incompatible rounds stay separate | index.html, script.js | Intermediate |
| LocalStorage integration | Remember practice preferences locally | Blocked storage still permits a round | index.html, script.js | Intermediate |
| Typing history | Store a dated list of results | Earlier scores survive a reload | index.html, script.js | Intermediate |
| Performance graphs | Plot speed across sessions | Each point has a readable numerical value | index.html, style.css, script.js | Intermediate |
| Accuracy improvement charts | Compare accuracy over time | Missing sessions do not appear as zero scores | index.html, script.js | Intermediate |
| Achievement badges | Recognize a fully accurate passage | Early empty submission earns nothing | index.html, script.js | Beginner |
| Daily typing challenges | Assign a consistent passage by local date | Reloading within the day preserves the challenge | index.html, script.js | Intermediate |
| Light mode | Design a bright reading palette | Passage contrast remains strong in daylight | index.html, style.css, script.js | Beginner |
| Custom color themes | Allow accent selection | Low contrast combinations trigger a warning | index.html, style.css, script.js | Intermediate |
| Sound effects | Offer optional feedback sounds | Muted practice stays silent after restart | index.html, script.js | Intermediate |
| Keyboard shortcuts | Document accessible start and restart keys | Text entry never triggers a reset | index.html, script.js | Beginner |
| Result sharing | Share a plain text result with consent | No typed passage leaves the page | index.html, script.js | Intermediate |
| Downloadable performance reports | Export a session summary | The report includes elapsed time and units | index.html, script.js | Intermediate |
| Accessibility improvements | Announce key timer milestones | Screen readers avoid repetitive updates | index.html, style.css, script.js | Beginner |
| Performance optimization | Measure typing latency on long passages | Cursor movement stays responsive during input | index.html, script.js | Intermediate |
| Automated calculation tests | Check empty and partial submissions | Known time samples yield expected scores | script.js, tests.html (new) | Beginner |
| Reproduction guide | Document whether corrections affect the final score | A reader can verify the behavior with sample data | README.md | Beginner |
| Code organization | Separate rendering from updates in newParagraph | Existing user actions still pass the regression checks | script.js | Intermediate |

## Local development setup

Fork the [JavaScript repository](https://github.com/jitacm/15-days-dev-javascript) on GitHub. Replace YOUR-USERNAME with your GitHub username in the commands below.

```bash
git clone https://github.com/YOUR-USERNAME/15-days-dev-javascript.git
cd 15-days-dev-javascript/TypeRush
git switch -c feature/typerush-accuracy-tracker
```

Open `index.html` directly or use Live Server from VS Code. Verify that the starting version behaves as described in the README. No build step is needed.

## Understanding the folder structure

- [`index.html`](index.html) — Defines the page structure, visible instructions, controls and labels. Loads local scripts in order.
- [`style.css`](style.css) — Keep the passage readable above the input. Responsive rules adjust spacing and typography.
- [`script.js`](script.js) — Connects browser events to the application state and renders changes. Start with newParagraph to trace the main interaction.
- [`paragraphs.js`](paragraphs.js) — Supplies thirty original passages as an array of topic and text pairs.
- [`assets/favicon.svg`](assets/favicon.svg) — Local vector mark used by the browser tab and heading.
- [`README.md`](README.md) — Explains usage, current behavior and test expectations.
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — Lists development ideas, review checks and the Git workflow.

## HTML development guidelines

Use native buttons, labels and form controls. Keep IDs unique and update the matching listener whenever an ID changes. Explain the purpose of controls in visible language. Make validation messages available next to the action that caused them.

## CSS styling guidelines

Keep the passage readable above the input. Test at 320, 768 and 1280 CSS pixels as well as increased text size. Inspect wrapping, focus rings and spacing around the most crowded part of the interface. Keep styles local to this directory.

## JavaScript coding guidelines

Keep elapsed time independent of how often the screen redraws. Use descriptive function names and predictable return values. Attach listeners during initialization and insert user text through textContent. If the public behavior of a function changes, update the [function table](README.md#core-functions).

## Feature development guidelines

Describe the proposed interaction, what changes in memory and what the user sees after cancellation or repeated input. Preserve these existing boundaries unless your change explicitly addresses them.

The timer has a fixed duration. Pasting is allowed, so use this for practice rather than verified assessment. Speed is a gross character measure and cannot distinguish a pasted passage from typing.

## Bug reporting guidelines

Provide a short title, browser version, device, reproducible steps, expected result and actual result. Include elapsed seconds, target excerpt and final character count. Report console errors with private paths and personal details removed.

## UI and interaction improvements

Keep the passage readable above the input. Check the empty or initial state, ordinary use and recovery after an interrupted action. Include before and after views in your pull request when they help reviewers understand the change.

## Accessibility guidelines

Check the restart control and timer announcements. Tab through controls in reading order. Test Enter and Space on buttons, preserve visible focus and pair color changes with meaningful text. Explain any interaction that depends on precise pointer movement.

## Performance optimization

Measure interval callbacks and DOM updates during rapid input. Compare the same input before and after changing the code. Record the browser, device, input size and timings. Verify that previously correct results stay identical after the optimization.

## Documentation guidelines

Explain whether corrections affect the final score. Include a short reproducible example and distinguish implemented behavior from proposals. Keep Markdown links relative and verify them from this directory. Move completed ideas into the feature documentation when applicable.

## Testing requirements

- Submit five wrong characters and wait a minute → 1 WPM and five errors.
- Erase the whole answer after starting → the clock continues.
- Restart twice → the field stays empty with a full minute.
- Request a new prompt while typing → no previous timer changes the new prompt.
- Finish with an exact copy → accuracy reaches 100%.

Repeat relevant tests with keyboard input and touch-sized controls. Check the browser console and describe any browser or device you could not test. For a bug fix, include the original failing case and how to verify the corrected result.

## GitHub contribution workflow

1. Follow the [local setup](#local-development-setup) to fork, clone and create a branch.
2. Implement your changes inside `TypeRush/`. Run the application and repeat the checks above.
3. Inspect the changed paths and staged diff from inside the project folder. Adjust the example message and branch name to match your work.

```bash
git status --short
git diff
git add -- .
git diff --cached
git commit -m "feat: add real-time typing accuracy"
git push -u origin feature/typerush-accuracy-tracker
```

4. Open a pull request from your fork to the default branch of [jitacm/15-days-dev-javascript](https://github.com/jitacm/15-days-dev-javascript). Check the base repository and review the Files changed tab.
5. Respond to maintainer feedback and push follow-up commits to the same branch. Your GitHub pull request is your submission.

## Branch naming guidelines

Use a short descriptive path such as `feature/typerush-accuracy-tracker`. Other examples include `fix/typerush-validation` and `docs/typerush-usage`.

## Commit message guidelines

Use a verb that tells reviewers what changed. Examples include `feat: add real-time typing accuracy`, `docs: explain TypeRush test cases` and `style: improve TypeRush layout on narrow screens`.

## Pull request guidelines

Name the project and summarize the changes. Describe the original behavior, your implementation, how to reproduce the result and any remaining limitations. Link related discussions where useful. For visible changes include screenshots when they clarify the result.

## Pull request checklist

- [ ] The app opens directly and the new behavior works.
- [ ] Existing interactions and input validation still work.
- [ ] The console has no new errors and the HTML remains valid.
- [ ] Phone, tablet and desktop layouts remain usable.
- [ ] Keyboard focus and labels are clear.
- [ ] Code is readable and consistently formatted.
- [ ] Relevant documentation and examples are current.
- [ ] Visual changes have supporting screenshots where useful.
- [ ] The diff excludes unnecessary dependencies and temporary files.
- [ ] No credentials, confidential information or private test data appear.

## Suggested future improvements

- **Real-time WPM calculation** — Display a provisional speed during typing. The estimate agrees with the final formula.
- **Multiple time durations** — Offer shorter and longer rounds. Restart honors the selected length.
- **Easy, medium and hard difficulty** — Group passages by vocabulary and punctuation. A new passage respects the chosen level.
- **Custom paragraph creation** — Accept pasted practice text. Blank passages cannot start a test.

## Community conduct

Treat other participants with respect. Explain technical concerns through reproducible examples, acknowledge earlier work and give people room to ask questions. Keep discussion relevant to the project. Typed text stays in page memory. Practice using the supplied passages. A shared screen may expose whatever is in the input field.
