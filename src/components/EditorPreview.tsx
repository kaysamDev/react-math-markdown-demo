import { useRef, useCallback } from "react";
import { MathMarkdown } from "react-math-markdown";

interface EditorPreviewProps {
	content: string;
	onContentChange: (content: string) => void;
	onOpenCalc: () => void;
	cursorRef: React.RefObject<number>;
}

export default function EditorPreview({
	content,
	onContentChange,
	onOpenCalc,
	cursorRef,
}: EditorPreviewProps) {
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	const trackCursor = useCallback(() => {
		if (textareaRef.current) {
			cursorRef.current = textareaRef.current.selectionStart ?? 0;
		}
	}, [cursorRef]);

	return (
		<div className="grid grid-cols-2 gap-6 items-start">
			<div className="bg-white rounded-[10px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col h-screen min-w-142.5">
				<div className="py-3 px-4 border-b border-[#eee] font-semibold text-[0.85rem] text-[#555] bg-[#fafafa] flex justify-between items-center">
					<span>Markdown + LaTeX Source</span>
					<button
						className="py-1 px-3 rounded-md cursor-pointer text-[0.8rem] font-medium bg-[#0070f3] text-white border border-[#0070f3]"
						onClick={onOpenCalc}
					>
						Math Calculator
					</button>
				</div>
				<textarea
					ref={textareaRef}
					className="w-full flex-1 border-none outline-none resize-none font-mono text-[13px] leading-[1.6] p-4 bg-white"
					value={content}
					onChange={(e) => onContentChange(e.target.value)}
					onSelect={trackCursor}
					onClick={trackCursor}
					onKeyUp={trackCursor}
					spellCheck={false}
				/>
			</div>
			<div className="bg-white rounded-[10px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sticky top-6 max-h-[calc(100vh-3rem)] min-w-142.5">
				<div className="py-3 px-4 border-b border-[#eee] font-semibold text-[0.85rem] text-[#555] bg-[#fafafa]">
					Rendered Preview (KaTeX)
				</div>
				<div className="flex-1 p-4 overflow-y-auto leading-[1.7]">
					<MathMarkdown content={content} />
				</div>
			</div>
		</div>
	);
}
