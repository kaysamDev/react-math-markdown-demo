import React, { useState, useRef, useCallback } from "react";
import { MathMarkdown } from "react-math-markdown";
import { MATH_CATEGORIES, type MathSymbol } from "./math-categories";

interface MathCalculatorProps {
	onInsert: (latex: string, mode: "inline" | "display") => void;
	onClose: () => void;
}

export default function MathCalculator({
	onInsert,
	onClose,
}: MathCalculatorProps) {
	const [activeTab, setActiveTab] = useState(0);
	const [latex, setLatex] = useState("");
	const [mode, setMode] = useState<"inline" | "display">("inline");
	const inputRef = useRef<HTMLInputElement>(null);

	const handleSymbolClick = useCallback((symbol: MathSymbol) => {
		setLatex((prev) => {
			const input = inputRef.current;
			if (input) {
				const start = input.selectionStart ?? prev.length;
				const end = input.selectionEnd ?? prev.length;
				const next = prev.slice(0, start) + symbol.latex + prev.slice(end);
				// Set cursor position after inserted text
				setTimeout(() => {
					input.focus();
					const pos = start + symbol.latex.length;
					input.setSelectionRange(pos, pos);
				}, 0);
				return next;
			}
			return prev + symbol.latex;
		});
	}, []);

	const handleInsert = useCallback(() => {
		if (latex.trim()) {
			onInsert(latex.trim(), mode);
		}
		onClose();
	}, [latex, mode, onInsert, onClose]);

	const handleKeyDown = useCallback(
		(e: React.KeyboardEvent) => {
			if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
				handleInsert();
			} else if (e.key === "Escape") {
				onClose();
			}
		},
		[handleInsert, onClose],
	);

	// Build preview content
	const previewContent = latex.trim()
		? mode === "inline"
			? `\\(${latex.trim()}\\)`
			: `\\[${latex.trim()}\\]`
		: "";

	return (
		<div
			className="fixed inset-0 bg-black/35 flex items-center justify-center z-1000"
			onClick={onClose}
			onKeyDown={handleKeyDown}
		>
			<div
				className="bg-white rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] w-160 max-h-[80vh] flex flex-col overflow-hidden"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Header */}
				<div className="flex justify-between items-center px-5 py-4 border-b border-[#eee] font-semibold text-base">
					<span>Math Calculator</span>
					<button
						className="bg-transparent border-none text-xl cursor-pointer text-[#888] py-1 px-2 rounded"
						onClick={onClose}
					>
						✕
					</button>
				</div>

				{/* Category Tabs */}
				<div className="flex gap-0.5 px-4 pt-2 border-b border-[#eee] overflow-x-auto">
					{MATH_CATEGORIES.map((cat, i) => (
						<button
							key={cat.name}
							className={`px-3 py-1.5 border-0 border-b-2 bg-transparent cursor-pointer text-[0.8rem] font-medium whitespace-nowrap transition-all duration-150 ${
								activeTab === i
									? "text-[#0070f3] border-b-[#0070f3]"
									: "text-[#666] border-b-transparent"
							}`}
							onClick={() => setActiveTab(i)}
						>
							<span className="mr-1">{cat.icon}</span>
							{cat.name}
						</button>
					))}
				</div>

				{/* Symbol Grid */}
				<div className="grid grid-cols-[repeat(auto-fill,minmax(60px,1fr))] gap-1.5 px-5 py-4 overflow-y-auto max-h-60">
					{MATH_CATEGORIES[activeTab].symbols.map((sym) => (
						<button
							key={sym.latex}
							className="flex items-center justify-center p-2 border border-[#e0e0e0] rounded-md bg-[#fafafa] cursor-pointer text-base font-serif min-h-10 transition-all duration-100 hover:bg-[#e8f0fe] hover:border-[#0070f3]"
							title={sym.desc ? `${sym.desc}\n${sym.latex}` : sym.latex}
							onClick={() => handleSymbolClick(sym)}
						>
							{sym.label}
						</button>
					))}
				</div>

				{/* LaTeX Input */}
				<div className="px-5 py-4 border-t border-[#eee]">
					<div className="flex gap-2 mb-2 items-center">
						<label className="text-[0.8rem] text-[#555] font-medium">
							LaTeX:
						</label>
						<div className="flex-1" />
						<label className="text-[0.8rem] text-[#555] cursor-pointer">
							<input
								type="radio"
								name="mode"
								checked={mode === "inline"}
								onChange={() => setMode("inline")}
								className="mr-1"
							/>
							Inline \( ... \)
						</label>
						<label className="text-[0.8rem] text-[#555] cursor-pointer">
							<input
								type="radio"
								name="mode"
								checked={mode === "display"}
								onChange={() => setMode("display")}
								className="mr-1"
							/>
							Display \[ ... \]
						</label>
					</div>
					<input
						ref={inputRef}
						className="w-full py-2.5 px-3 text-sm font-mono border border-[#ddd] rounded-md outline-none box-border"
						value={latex}
						onChange={(e) => setLatex(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder="Type LaTeX or click symbols above..."
						autoFocus
					/>
				</div>

				{/* Live Preview */}
				<div className="px-5 py-3 bg-[#f8f9fa] border-t border-[#eee] min-h-12.5 flex items-center justify-center text-xl">
					{previewContent ? (
						<MathMarkdown content={previewContent} />
					) : (
						<span className="text-[#bbb] text-[0.9rem]">
							Preview appears here
						</span>
					)}
				</div>

				{/* Footer */}
				<div className="flex justify-end gap-2 px-5 py-3 border-t border-[#eee]">
					<button
						className="py-2 px-5 rounded-md cursor-pointer text-sm font-medium border border-[#ccc] bg-white text-[#555]"
						onClick={onClose}
					>
						Cancel
					</button>
					<button
						className={`py-2 px-5 rounded-md cursor-pointer text-sm font-medium border border-[#0070f3] bg-[#0070f3] text-white ${
							latex.trim() ? "opacity-100" : "opacity-50"
						}`}
						disabled={!latex.trim()}
						onClick={handleInsert}
					>
						Insert (Ctrl+Enter)
					</button>
				</div>
			</div>
		</div>
	);
}
