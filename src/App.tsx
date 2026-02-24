import { useState, useRef, useCallback } from "react";
import MathCalculator from "./components/MathCalculator";
import EditorPreview from "./components/EditorPreview";
import DebugPanel from "./components/DebugPanel";

const SAMPLE_CONTENT = `# Math + Markdown Demo

## Inline Math

The quadratic formula is \\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\).

Einstein's famous equation: \\(E = mc^2\\)

Greek letters: \\(\\alpha, \\beta, \\gamma, \\delta, \\epsilon, \\theta, \\lambda, \\pi, \\sigma, \\omega\\)

## Display Math

\\[
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
\\]

\\[
\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}
\\]

## Text Formatting

This is **bold**, this is *italic*, this is ***bold and italic***, and this is ~~strikethrough~~.

## Lists

- First item
- Second item
  - Nested item A
  - Nested item B
- Third item

1. Ordered one
2. Ordered two
3. Ordered three

## Blockquote

> Mathematics is the queen of the sciences.
> — Carl Friedrich Gauss

## Code

Inline code: \`const x = 42;\`

\`\`\`javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
\`\`\`

## Table

| Function | Derivative | Integral |
|----------|-----------|----------|
| \\(x^n\\) | \\(nx^{n-1}\\) | \\(\\frac{x^{n+1}}{n+1}\\) |
| \\(e^x\\) | \\(e^x\\) | \\(e^x\\) |
| \\(\\sin x\\) | \\(\\cos x\\) | \\(-\\cos x\\) |

## Matrix

\\[
A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}, \\quad \\det(A) = -2
\\]
`;

function App() {
	const [content, setContent] = useState(SAMPLE_CONTENT);
	const [showDebug, setShowDebug] = useState(false);
	const [showCalc, setShowCalc] = useState(false);
	const cursorRef = useRef<number>(0);

	const handleCalcInsert = useCallback(
		(latex: string, mode: "inline" | "display") => {
			const wrapped =
				mode === "inline" ? `\\(${latex}\\)` : `\n\\[${latex}\\]\n`;
			const pos = cursorRef.current;
			setContent((prev) => {
				const clamped = Math.min(pos, prev.length);
				return prev.slice(0, clamped) + wrapped + prev.slice(clamped);
			});
		},
		[],
	);

	return (
		<div className="w-full mx-auto p-6">
			{/* Header */}
			<div className="text-center mb-8">
				<div className="text-[2rem] font-bold text-[#111]">
					react-math-markdown
				</div>
				<div className="text-base text-[#666] mt-2">
					Unified Markdown + LaTeX rendering — edit on the left, preview on the
					right
				</div>
			</div>

			{/* Toolbar */}
			<div className="flex gap-2 items-center mb-6">
				<span className="text-[0.85rem] text-[#555]">Engine: KaTeX</span>
				<div className="flex-1" />
				<button
					className={`py-2 px-5 border rounded-md cursor-pointer text-sm font-medium transition-all duration-150 ${
						showDebug
							? "bg-[#0070f3] text-white border-[#0070f3]"
							: "bg-white text-inherit border-[#ccc]"
					}`}
					onClick={() => setShowDebug(!showDebug)}
				>
					{showDebug ? "Hide" : "Show"} Debug
				</button>
			</div>

			{/* Editor + Preview */}
			<EditorPreview
				content={content}
				onContentChange={setContent}
				onOpenCalc={() => setShowCalc(true)}
				cursorRef={cursorRef}
			/>

			{/* Math Calculator Modal */}
			{showCalc && (
				<MathCalculator
					onInsert={handleCalcInsert}
					onClose={() => setShowCalc(false)}
				/>
			)}

			{/* Debug Panel */}
			{showDebug && <DebugPanel content={content} />}
		</div>
	);
}

export default App;
