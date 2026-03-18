# Weekly Lesson Plan Builder

A static app that reproduces the `Saint Francis School` weekly template with editable content and direct PDF download.

The layout was adjusted using the original Word file `Formato Planes Semanales (1) (1).doc` as reference.

## How To Use It

1. Open [index.html](/Users/christianmercado/Documents/New%20project/weekly-lesson-plan-builder/index.html) in a browser or upload this folder to GitHub Pages.
2. The app opens with a blank template.
3. The two-page preview updates automatically.
4. Use `Reset` to restore the blank template at any time.
5. Use `Load Full Example` to fill the plan with a 2026-2027 Physical Education example.
6. Click `Download PDF` to save the final file.

## Input Format

- Short fields: `KEY: value`
- Long fields: `[BLOCK_NAME]` content `[/BLOCK_NAME]`
- Line breaks are allowed inside blocks.

## Customization

- The design, table, colors, and structure follow the provided reference.
- The crest file is in [assets/saint-francis-school.svg](/Users/christianmercado/Documents/New%20project/weekly-lesson-plan-builder/assets/saint-francis-school.svg).
