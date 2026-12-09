# MCR — Momentum for Health Crisis Residential

An information-first, offline-friendly reference for group subjects at Momentum for Health Crisis Residential (MCR), based on the **printed** content in the supplied “Cognitive Distortions” worksheet photos the “Urge Surfing” sheet, and the supplied “How to Think Dialectically Part 1” pages. Red handwritten annotations are excluded.

## Open the app

Open `index.html` directly in a modern browser. No installation, build step, account, external fonts, network requests, or API keys are required.

Alternatively, from the repository root:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Then open `/HTML%20Apps/MCR/` on that server.

## Features

- Three subject tabs: **Cognitive Distortions**, **Urge Surfing**, and **Dialectical Thinking**, with keyboard arrow, Home/End navigation and direct subject links (`#cognitive-distortions`, `#urge-surfing`, `#dialectical-thinking`).
- Six common cognitive distortion patterns, with their printed definitions and examples (lightly condensed for readability).
- Reframing examples and prompts from the second worksheet, visible alongside each pattern without expanding anything.
- An information section explaining four ways to find a more balanced thought.
- A four-step worksheet with optional pattern selection, collapsed under **Optional: write a reframe**. Reading the subject does not require an exercise. Switching subject tabs preserves in-progress writing; previously saved browser worksheets are still supported.
- An urge-surfing section with a redrawn wave diagram, four selectable stages and self-paced prompts, practice steps, four reminders, trigger-management strategies, and delay/distraction ideas. The stages are illustrative, not a timer or prediction; no urge data is collected or saved.
- Eight strategies and examples from the first pillar of the dialectical thinking handout.
- Explicit **Save in this browser**, restore, text download, and confirmed clearing.
- **Print subject** prints the currently selected subject. The optional worksheet is included only if expanded; the other subjects and tab controls are omitted.
- Responsive layout, keyboard-accessible native controls, reduced-motion support, and no third-party dependencies.

## Privacy

Writing is held in the current tab until the user explicitly saves. **Save in this browser** stores one worksheet in `localStorage` under `mcr-worksheet-v1`. Saving overwrites the previous worksheet; edits are not automatically saved. Reloading restores the last saved version. Browser storage is not encrypted or password protected: anyone using the same browser profile may be able to read it. Storage behavior for directly opened `file:` pages varies by browser; downloading is an alternative.

**Clear worksheet** deletes the saved copy and clears the form after confirmation. Downloaded and printed copies must be deleted or disposed of separately. No writing is sent to a server. This app does not assess symptoms, diagnose, or provide automated therapy.

## Source attribution

Adapted from the user-supplied printed worksheets, “Cognitive Distortions,” © 2025 Choosing Therapy, Inc. All rights reserved. The added “Urge Surfing” material is adapted from the supplied worksheet, © 2021 Therapist Aid LLC, provided by TherapistAid.com. Its diagram is redrawn in SVG; stage prompts, the timing caveat, and the safety note are app additions. Original copyright attributions are preserved in the app. This is a personal reference for group materials, not an official Momentum for Health program website. The app does not reproduce the photographs, red annotations, or QR codes, and does not imply affiliation or endorsement. This educational worksheet is not a substitute for therapy and works best with guidance from a professional.

## Files

- `index.html` — app structure and worksheet
- `styles.css` — responsive screen and print styles
- `app.js` — static worksheet content and local interactions
