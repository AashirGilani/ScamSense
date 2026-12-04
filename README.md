# ScamSense

A gamified web app for scam recognition training. CS3014 Applied Human Computer Science, Project Phase 4.

## Run it
No install and no build step.

1. Download or clone this repository.
2. Open `index.html` in Chrome, Edge or Firefox.
3. For a phone view, press F12, turn on the device toolbar and set the size to 360 × 800.

## Put it online (GitHub Pages)
1. Create a **public** repository on GitHub and upload everything in this folder (`index.html` must be at the top).
2. Open **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, then **main** and **/ (root)**. Save.
3. After a minute the page shows your live address.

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

## Who built what
| Member | Roll number | Work |
|---|---|---|
| Ali Aashir | 24F-0535 | [Fill] |
| Shahan Haider | 24F-0617 | [Fill] |
| Humd Warris | 24F-0542 | [Fill] |

The code was written with Claude (Anthropic), an AI tool.

## Credits
Material Design Icons by Google (Apache 2.0). Inter and Noto Nastaliq Urdu fonts (SIL Open Font License).
All messages, links and player names are made up.
