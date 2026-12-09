# FarmaTrace

**FarmaTrace** is a university Human–Computer Interaction (HCI) prototype of an app that tracks **surgical instrument trays** as they move through the hospital's **Central Sterile Services Department (CSSD)**: from the dirty area, through washing, packaging and sterilization, to the operating room (OR) and back.

It is designed for three kinds of user, each with its own colour line at the top of the screen:

| Role | Person (demo) | Colour |
|---|---|---|
| CSSD Technician | Lucía Moreno | Blue |
| OR Nurse | Javier Ortega | Teal |
| Supervisor | Marta Gil | Purple |

This is the responsive web version of our Figma prototype. It is built with plain HTML, CSS and JavaScript (no frameworks, no libraries, no build step), and all data is simulated in memory.

## The 3 tasks

**Task A – Intake (Technician).** Receive a dirty tray coming back from the OR. Scan Tray #4052 (or type its code if the label can't be read), review the instrument count (31/32, Kelly forceps reported missing) and confirm. The confirm button then stays disabled until you press **Scan next tray**, so the same tray can't be registered twice.

**Task B – Verify a tray in the OR (Nurse).** Before opening a sterile tray, the nurse scans it from **Today's OR Schedule**:
- **Valid tray:** a full green **SAFE TO OPEN** screen with three checks. It is then linked to the surgery, and the schedule shows *Tray #105 linked*.
- **Recalled tray:** a full red **DO NOT OPEN** screen explaining why, with a button to request an urgent replacement.

**Task C – Load Release (Technician).** Review a finished sterilizer load's three checks (cycle parameters, chemical indicator, biological indicator) and release it with a PIN. Loads with a pending or failed check cannot be released, and the screen explains why.

The app also includes:
- **Urgent Tray Request** for the nurse.
- **Emergency Recall** for the supervisor.
- A "Coming soon" screen for the other menu options.

## How to use the demo

1. Open `index.html` in a browser (double-click works), or visit the GitHub Pages site.
2. **Log in** either way:
   - Press **Demo: simulate badge scan**, or
   - Type **any 4 digits** as the PIN and press **Sign In**.
3. **Choose a role**: Technician (Lucía Moreno), OR Nurse (Javier Ortega) or Supervisor (Marta Gil).
4. Check **"Signed in as …"** and press **Continue**. **Not you?** takes you back to the role screen.
5. On the Home screen, tap an option or press keys **1–6**.
6. To try another role, press **Sign Out** in the header and sign in again.

| What | How |
|---|---|
| Log in | Badge button, or **any 4-digit PIN** |
| Release a load (Task C) | PIN **1234**. After 3 wrong PINs the release is locked ("Release locked, contact the supervisor"). |
| Scan a tray (Intake) | **Simulate scan**, or **Code can't be read** and type **4052** |
| Verify a tray (Nurse) | Tap a surgery, then **Simulate scan – valid tray** or **Simulate scan – recalled tray** |
| Go offline (demo) | Click the **Online / Offline – will sync** indicator in the header |
| Reset everything | Reload the page (data lives only in memory) |

Suggested walkthroughs:
- **Technician:** Intake → Simulate scan → Confirm → Scan next tray. Then Home → Load Release → Load #16 → PIN 1234.
- **Nurse:** Today's OR Schedule → 15:30 Knee arthroscopy → valid tray → Link → back to schedule. Tap it again → recalled tray → *Why am I seeing this?* → Request Urgent Replacement Tray → select Tray #212 → Request Priority. Request again to see the "no tray available / Notify CSSD" case.
- **Supervisor:** Recall (Quarantine) → Export Recall Report.

## Accessibility and design

- High-contrast black and white, with 18 px base text and bold titles.
- Contrast meets WCAG 2.2 AA (checked with axe-core on every screen).
- Every status uses **colour + icon + text**: green = OK, amber = warning or pending, red = error or blocked.
- Every button and touch target is at least 48 px high.
- Fully usable with the keyboard, with a visible focus ring, a skip link, and focus moved to the new screen on navigation.
- All fields have labels. Status messages are announced through `aria-live` regions.
- Dialogs trap focus and close with **Escape** or **Cancel**.
- The layout is responsive from 375 px phones to desktop, with no horizontal scrolling. On the SAFE TO OPEN and DO NOT OPEN screens, the main button is always visible without scrolling.

## Files

```
index.html        App shell, dialogs
css/styles.css    All styles (design tokens, responsive layout)
js/app.js         Hash router (#/login, #/home, #/intake, ...), simulated data, all screens and flows
```

## Publishing on GitHub Pages

Push the folder to a GitHub repository, then go to **Settings → Pages → Deploy from a branch**, and choose the branch and the `/ (root)` folder. All paths are relative, so it works without any configuration.

## Credits

Built with [Claude Code](https://claude.com/claude-code) from our team's Figma prototype (iteration 2) and the reference Load Release screen.
