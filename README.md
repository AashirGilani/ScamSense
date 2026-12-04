# ScamSense

A gamified web app for scam recognition training. CS3014 Applied Human Computer Science, Project Phase 4.

## Run it
No install and no build step.

1. Download or clone this repository.
2. Open `index.html` in Chrome, Edge or Firefox.

## Test login
There is no server, so there are no passwords. Any valid email or 11-digit number starting with 03 works,
for example `03001234567`. "Continue as guest" needs nothing.

## The three core tasks
- **T1, see why a message was a scam:** Continue as guest → Level 1 → Start round → Scam.
- **T2, switch to Urdu and retry:** tap اردو → Continue as guest → Level 1 → Start → answer one message wrongly → Try again.
- **T3, play as guest and see the score:** Continue as guest → Level 1 → answer all 5 messages → Round complete.

## Showing error and empty states
Real empty states appear on Learn and Progress before you play. Turning off the internet shows "No internet".
Errors that need a server are shown by adding one of these to the end of the address (before any `#`):

| Add to address | Shows | Then |
|---|---|---|
| `?demo=msgerror` | Message could not load | start a round |
| `?demo=nomessages` | No new messages | start a round |
| `?demo=savederror` | Bookmarks could not load | open Learn |
| `?demo=boarderror` | Leaderboard could not load | open Leaderboard |
| `?demo=boardempty` | Empty leaderboard | open Leaderboard |
| `?demo=server` | Server error | |
| `?demo=session` | Session expired | |
| `?demo=offline` | No internet | |

## Files
| File | What it holds |
|---|---|
| `index.html` | The page: top bar, screen area, bottom tabs |
| `css/style.css` | Colours, type and components (same values as the Figma design system) |
| `js/data.js` | All English and Urdu text, the 20 sample messages, sample leaderboard |
| `js/app.js` | Screens, rules (points, streak, unlocking), saving, swipe |
| `js/icons.js` | Icons |

## Rules in the app
- +10 points for a correct answer. A wrong answer resets the streak to 0.
- Accuracy counts the first try on each message.
- 3 of 5 correct unlocks the next level.
- Guest progress is not saved. Signed-up progress is saved in the browser only.
