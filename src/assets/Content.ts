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

export default SAMPLE_CONTENT;
