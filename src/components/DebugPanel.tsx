import { preprocessDelimiters } from "react-math-markdown";

interface DebugPanelProps {
	content: string;
}

export default function DebugPanel({ content }: DebugPanelProps) {
	return (
		<div className="mt-6 bg-white rounded-[10px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden">
			<div className="py-3 px-4 border-b border-[#eee] font-semibold text-[0.85rem] text-[#555] bg-[#fafafa] flex justify-between">
				<span>Preprocessed Content (after delimiter normalization)</span>
			</div>
			<pre className="p-4 text-xs leading-normal whitespace-pre-wrap wrap-break-word max-h-62.5 overflow-y-auto bg-[#1e1e1e] text-[#d4d4d4] m-0">
				<code>{preprocessDelimiters(content)}</code>
			</pre>
		</div>
	);
}
