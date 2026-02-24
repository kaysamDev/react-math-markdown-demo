# react-math-markdown Demo

An interactive playground for the [`react-math-markdown`](https://www.npmjs.com/package/react-math-markdown) library — write Markdown with embedded LaTeX and see it rendered in real time with KaTeX.

## Features

- **Live editor + preview** — side-by-side Markdown/LaTeX source editor with a sticky rendered preview panel
- **Math Calculator** — modal with categorised symbol grids (Greek letters, operators, calculus, matrices, etc.) and a LaTeX input with live preview; insert as inline or display math
- **Full Markdown support** — headings, bold/italic/strikethrough, lists, blockquotes, code blocks, tables
- **KaTeX rendering** — inline (`\(...\)`) and display (`\[...\]`) math via KaTeX
- **Debug panel** — toggle to inspect the preprocessed content before rendering

## Tech Stack

| Layer          | Technology                                                                       |
| -------------- | -------------------------------------------------------------------------------- |
| Framework      | React 19 + TypeScript                                                            |
| Build          | Vite 7                                                                           |
| Styling        | Tailwind CSS v4                                                                  |
| Math rendering | [react-math-markdown](https://www.npmjs.com/package/react-math-markdown) + KaTeX |
| Linting        | ESLint 9 with typescript-eslint                                                  |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server with HMR   |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint across the project        |

## Project Structure

```
src/
├── App.tsx                        # Root component, state management
├── components/
│   ├── EditorPreview.tsx          # Side-by-side editor + preview panel
│   ├── MathCalculator.tsx         # Math symbol picker / LaTeX input modal
│   ├── DebugPanel.tsx             # Preprocessed content viewer
│   └── math-categories.ts        # Symbol/category data for the calculator
├── index.css                      # Tailwind + KaTeX CSS imports, base styles
├── App.css                        # Root layout styles
└── main.tsx                       # Entry point (StrictMode)
```

## Usage

1. Edit Markdown and LaTeX in the left panel.
2. Click **Math Calculator** to browse symbols or type raw LaTeX, then insert it at the cursor position.
3. Toggle **Show Debug** to inspect the preprocessed delimiter output.

### Supported Math Delimiters

| Delimiter   | Type                 |
| ----------- | -------------------- |
| `\( ... \)` | Inline math          |
| `\[ ... \]` | Display (block) math |

## License

MIT
