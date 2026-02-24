export interface MathSymbol {
	label: string;
	latex: string;
	/** Tooltip description */
	desc?: string;
}

export interface MathCategory {
	name: string;
	icon: string;
	symbols: MathSymbol[];
}

/* eslint-disable no-useless-escape */
export const MATH_CATEGORIES: MathCategory[] = [
	{
		name: "Common",
		icon: "±",
		symbols: [
			{ label: "+", latex: "+", desc: "Plus" },
			{ label: "−", latex: "-", desc: "Minus" },
			{ label: "×", latex: "\\times ", desc: "Multiply" },
			{ label: "÷", latex: "\\div ", desc: "Divide" },
			{ label: "=", latex: "=", desc: "Equals" },
			{ label: "≠", latex: "\\neq ", desc: "Not equal" },
			{ label: "±", latex: "\\pm ", desc: "Plus-minus" },
			{ label: "<", latex: "<", desc: "Less than" },
			{ label: ">", latex: ">", desc: "Greater than" },
			{ label: "≤", latex: "\\leq ", desc: "Less or equal" },
			{ label: "≥", latex: "\\geq ", desc: "Greater or equal" },
			{ label: "≈", latex: "\\approx ", desc: "Approximately" },
			{ label: "∞", latex: "\\infty ", desc: "Infinity" },
			{ label: "…", latex: "\\ldots ", desc: "Ellipsis" },
			{ label: "∴", latex: "\\therefore ", desc: "Therefore" },
			{ label: "∵", latex: "\\because ", desc: "Because" },
		],
	},
	{
		name: "Structures",
		icon: "⁄",
		symbols: [
			{ label: "a/b", latex: "\\frac{a}{b}", desc: "Fraction" },
			{ label: "√", latex: "\\sqrt{x}", desc: "Square root" },
			{ label: "∛", latex: "\\sqrt[3]{x}", desc: "Cube root" },
			{ label: "xⁿ", latex: "x^{n}", desc: "Superscript" },
			{ label: "xₙ", latex: "x_{n}", desc: "Subscript" },
			{ label: "xₙᵐ", latex: "x_{n}^{m}", desc: "Sub + super" },
			{ label: "|x|", latex: "|x|", desc: "Absolute value" },
			{ label: "⌈x⌉", latex: "\\lceil x \\rceil", desc: "Ceiling" },
			{ label: "⌊x⌋", latex: "\\lfloor x \\rfloor", desc: "Floor" },
			{ label: "(n k)", latex: "\\binom{n}{k}", desc: "Binomial" },
			{ label: "lim", latex: "\\lim_{x \\to a}", desc: "Limit" },
			{ label: "log", latex: "\\log_{b}(x)", desc: "Logarithm" },
			{ label: "ln", latex: "\\ln(x)", desc: "Natural log" },
		],
	},
	{
		name: "Greek",
		icon: "α",
		symbols: [
			{ label: "α", latex: "\\alpha ", desc: "alpha" },
			{ label: "β", latex: "\\beta ", desc: "beta" },
			{ label: "γ", latex: "\\gamma ", desc: "gamma" },
			{ label: "δ", latex: "\\delta ", desc: "delta" },
			{ label: "ε", latex: "\\epsilon ", desc: "epsilon" },
			{ label: "ζ", latex: "\\zeta ", desc: "zeta" },
			{ label: "η", latex: "\\eta ", desc: "eta" },
			{ label: "θ", latex: "\\theta ", desc: "theta" },
			{ label: "λ", latex: "\\lambda ", desc: "lambda" },
			{ label: "μ", latex: "\\mu ", desc: "mu" },
			{ label: "π", latex: "\\pi ", desc: "pi" },
			{ label: "ρ", latex: "\\rho ", desc: "rho" },
			{ label: "σ", latex: "\\sigma ", desc: "sigma" },
			{ label: "τ", latex: "\\tau ", desc: "tau" },
			{ label: "φ", latex: "\\phi ", desc: "phi" },
			{ label: "ψ", latex: "\\psi ", desc: "psi" },
			{ label: "ω", latex: "\\omega ", desc: "omega" },
			{ label: "Δ", latex: "\\Delta ", desc: "Delta" },
			{ label: "Σ", latex: "\\Sigma ", desc: "Sigma" },
			{ label: "Ω", latex: "\\Omega ", desc: "Omega" },
		],
	},
	{
		name: "Calculus",
		icon: "∫",
		symbols: [
			{ label: "∫", latex: "\\int ", desc: "Integral" },
			{ label: "∫ᵃᵇ", latex: "\\int_{a}^{b} ", desc: "Definite integral" },
			{ label: "∬", latex: "\\iint ", desc: "Double integral" },
			{ label: "∮", latex: "\\oint ", desc: "Contour integral" },
			{ label: "Σ", latex: "\\sum_{i=1}^{n} ", desc: "Summation" },
			{ label: "Π", latex: "\\prod_{i=1}^{n} ", desc: "Product" },
			{ label: "d/dx", latex: "\\frac{d}{dx}", desc: "Derivative" },
			{
				label: "∂/∂x",
				latex: "\\frac{\\partial}{\\partial x}",
				desc: "Partial derivative",
			},
			{ label: "∇", latex: "\\nabla ", desc: "Nabla/gradient" },
			{ label: "f'", latex: "f'(x)", desc: "Prime notation" },
		],
	},
	{
		name: "Trig",
		icon: "sin",
		symbols: [
			{ label: "sin", latex: "\\sin ", desc: "Sine" },
			{ label: "cos", latex: "\\cos ", desc: "Cosine" },
			{ label: "tan", latex: "\\tan ", desc: "Tangent" },
			{ label: "csc", latex: "\\csc ", desc: "Cosecant" },
			{ label: "sec", latex: "\\sec ", desc: "Secant" },
			{ label: "cot", latex: "\\cot ", desc: "Cotangent" },
			{ label: "sin⁻¹", latex: "\\arcsin ", desc: "Arcsine" },
			{ label: "cos⁻¹", latex: "\\arccos ", desc: "Arccosine" },
			{ label: "tan⁻¹", latex: "\\arctan ", desc: "Arctangent" },
		],
	},
	{
		name: "Sets",
		icon: "∈",
		symbols: [
			{ label: "∈", latex: "\\in ", desc: "Element of" },
			{ label: "∉", latex: "\\notin ", desc: "Not element of" },
			{ label: "⊂", latex: "\\subset ", desc: "Subset" },
			{ label: "⊆", latex: "\\subseteq ", desc: "Subset or equal" },
			{ label: "∪", latex: "\\cup ", desc: "Union" },
			{ label: "∩", latex: "\\cap ", desc: "Intersection" },
			{ label: "∅", latex: "\\emptyset ", desc: "Empty set" },
			{ label: "ℝ", latex: "\\mathbb{R}", desc: "Real numbers" },
			{ label: "ℤ", latex: "\\mathbb{Z}", desc: "Integers" },
			{ label: "ℕ", latex: "\\mathbb{N}", desc: "Natural numbers" },
			{ label: "∀", latex: "\\forall ", desc: "For all" },
			{ label: "∃", latex: "\\exists ", desc: "Exists" },
		],
	},
	{
		name: "Matrix",
		icon: "▦",
		symbols: [
			{
				label: "2×2",
				latex: "\\begin{pmatrix} a & b \\\\\\\\ c & d \\end{pmatrix}",
				desc: "2×2 matrix",
			},
			{
				label: "3×3",
				latex:
					"\\begin{pmatrix} a & b & c \\\\\\\\ d & e & f \\\\\\\\ g & h & i \\end{pmatrix}",
				desc: "3×3 matrix",
			},
			{
				label: "[2×2]",
				latex: "\\begin{bmatrix} a & b \\\\\\\\ c & d \\end{bmatrix}",
				desc: "2×2 bracket matrix",
			},
			{
				label: "det",
				latex: "\\begin{vmatrix} a & b \\\\\\\\ c & d \\end{vmatrix}",
				desc: "Determinant",
			},
			{ label: "vec", latex: "\\vec{v}", desc: "Vector" },
			{ label: "hat", latex: "\\hat{v}", desc: "Unit vector" },
			{ label: "·", latex: "\\cdot ", desc: "Dot product" },
			{ label: "⊗", latex: "\\otimes ", desc: "Tensor/cross" },
		],
	},
	{
		name: "Arrows",
		icon: "→",
		symbols: [
			{ label: "→", latex: "\\rightarrow ", desc: "Right arrow" },
			{ label: "←", latex: "\\leftarrow ", desc: "Left arrow" },
			{ label: "↔", latex: "\\leftrightarrow ", desc: "Left-right arrow" },
			{ label: "⇒", latex: "\\Rightarrow ", desc: "Implies" },
			{ label: "⇐", latex: "\\Leftarrow ", desc: "Implied by" },
			{ label: "⇔", latex: "\\Leftrightarrow ", desc: "If and only if" },
			{ label: "↦", latex: "\\mapsto ", desc: "Maps to" },
			{ label: "→∞", latex: "\\to \\infty ", desc: "Tends to infinity" },
		],
	},
];
/* eslint-enable no-useless-escape */
