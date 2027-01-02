# Showing work

**Status:** Built, not released · **Written:** 2027-01-01

Five classes and two guide files, after a comparison with Tenon UI's 44 agent components.

## What was taken

The theme had no answer for work in several parts, for a small action that needs a second thought, for one bar in several parts, for the details of one thing or for dropping a file. Each is useful in an app with no agent in it, which is why they are here.

| Piece | Why a class |
|---|---|
| `steps` | `progress` shows one length. Nothing showed which part failed or what each came to |
| `confirm-button` | A dialog is too much for "Stop import", and Undo can't bring back a stopped one |
| `meter-split` | Pith drew one `meter` under each kind of file, so the kinds were hard to compare |
| `facts` | Each app wrote its own `dl` |
| `drop-area` | The File uploads page drew a dashed box by hand |

`guide/approvals.md` holds what to say around a request: the exact action, what a no costs, what can't be undone and who answered.

## What was left out

- The agent components themselves, such as a trace, a model route or a token board. No app in this repo has an agent in it
- The look: glows, gradients and a blue primary
- Focus on the approve button. A person who is typing when a request appears would answer it with Enter. Focus stays where it was, or goes to the answer that changes nothing
- Any of its code, drawings or words. Ten of the components are MIT, and the license of the other 34 forbids putting them in a library even when changed. Everything here was written from the theme's own parts

## Rulings

- A second press within 400ms of the first is the other half of a double press. It is ignored
- The question ends after ten seconds, except while the keyboard's focus is on the button
- The script holds the first press back in the capture phase, so an app's handler needs no change. Without the script the button acts at once, and the guide says so
- The split bar is hidden from a screen reader and the list beside it is not
