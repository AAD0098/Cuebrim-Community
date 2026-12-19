# Cuebrim Community

[![Windows tests](https://github.com/Sarbansah07/Cuebrim-Community/actions/workflows/windows.yml/badge.svg?branch=main)](https://github.com/Sarbansah07/Cuebrim-Community/actions/workflows/windows.yml)
[Contribute](CONTRIBUTING.md) · [Good first issues](https://github.com/Sarbansah07/Cuebrim-Community/labels/good%20first%20issue) · [License](LICENSE)

**Practice predicting edge cases before you run your code.** Cuebrim Community is a Windows desktop notebook for algorithm practice. Write down your approach, make a prediction, then reveal the expected result and the reasoning behind it.

Try a binary search by hand. If the available times are `[4, 4, 4]` and you arrive at `4`, which index should you return? Stopping at the first match you encounter can give you the wrong answer.

![The binary search drill with a sample C++ approach and three edge cases](docs/practice.png)

## Run locally

Install [Node.js 24](https://nodejs.org/) with npm and [Git](https://git-scm.com/). In PowerShell, run

```powershell
git clone https://github.com/Sarbansah07/Cuebrim-Community.git
cd Cuebrim-Community
npm ci
npm start
```

Setup downloads the public npm dependencies and Electron runtime. Practice requires no sign-in, API credentials or hosted service. The notebook does not run submitted code.

## Practice

| Drill | Technique | What to watch for |
| --- | --- | --- |
| First available slot | Binary search | Repeated values, empty input and arrivals after the final slot |
| Shortest qualifying window | Sliding window | Exact targets, repeated shrinking and impossible targets |
| Fewest train rides | Breadth-first search | Directed edges, cycles, duplicate routes and unreachable stations |

### Try one: Fewest train rides

The one-way routes are `D→A, B→D, A→B`. Before revealing the answer, predict the fewest rides from A to D and write down which route you expect to take.

<details>
<summary>Reveal the answer</summary>

It takes **two rides**: take `A→B`, then `B→D`. The arrow `D→A` goes from D to A, so you cannot reverse it to get a one-ride trip from A to D.

In your notes: If you predicted one ride, which arrow did you read backwards?

</details>

The timer runs across the whole practice session. Choose **Save notes** or press **Ctrl+S** to save changes for all drills. Changing drills keeps edits in memory. Closing the app resets the timer.

## Local data

The notebook uses Electron safeStorage and a separate profile. On Windows, notes are stored in `%APPDATA%\cuebrim-community\notes.enc`. A temporary encrypted file is renamed into place on save. Do not use this as a vault for credentials. Software running as the same Windows user may be able to read the notes. Losing access to your OS account may make saved notes unreadable.

If the notebook cannot open existing data, it disables editing to avoid overwriting it. Back up the encrypted file before troubleshooting. To reset the notebook, close the app and move the file to a safe location.

## Verify

```sh
npm test
npm run smoke
```

The first command type-checks, builds, and runs unit tests. The second starts a hidden Electron window using its own test profile, checks navigation and writes and reloads a sample note with the operating system's encryption service.

## Contribute

Start with a [good first issue](https://github.com/Sarbansah07/Cuebrim-Community/labels/good%20first%20issue) or propose a small input that exposes a common mistake. The [contribution guide](CONTRIBUTING.md) maps the code and explains how to test your change. Please [report security issues privately](SECURITY.md).

## Project boundaries

This edition includes only local practice tools. It has no live interview session, audio or screen capture, AI generation, account system, payment flow, app updater or server endpoints. It is a separate project and does not build the commercial installer.

## License

AGPL-3.0-or-later. Provided without warranty. See [LICENSE](LICENSE), [the upstream notice](LICENSE-SHORT) and [provenance](NOTICE.md).
