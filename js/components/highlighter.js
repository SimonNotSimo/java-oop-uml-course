/* ==========================================================================
   JAVA SYNTAX HIGHLIGHTER & REUSABLE CODE BLOCK COMPONENT
   Memoized single-pass tokenizer + non-selectable IDE line numbers.
   ========================================================================== */

const JAVA_KEYWORDS = new Set([
  "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char",
  "class", "const", "continue", "default", "do", "double", "else", "enum",
  "extends", "final", "finally", "float", "for", "if", "implements", "import",
  "instanceof", "int", "interface", "long", "new", "null", "package", "private",
  "protected", "public", "record", "return", "short", "static", "super",
  "switch", "this", "throw", "throws", "true", "false", "try", "var", "void",
  "while"
]);

const highlightCache = new Map();

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tokenizeLine(line) {
  const tokenRegex =
    /(\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[A-Za-z_]\w*)|\b(\d+(?:\.\d+)?[fFdDlL]?)\b|\b([A-Za-z_]\w*)\b/g;

  let result = "";
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(line.slice(lastIndex, match.index));
    }

    const [full, comment, stringLit, annotation, numberLit, identifier] = match;

    if (comment) {
      result += `<span class="tok-cmt">${escapeHtml(comment)}</span>`;
    } else if (stringLit) {
      result += `<span class="tok-str">${escapeHtml(stringLit)}</span>`;
    } else if (annotation) {
      result += `<span class="tok-ann">${escapeHtml(annotation)}</span>`;
    } else if (numberLit) {
      result += `<span class="tok-num">${escapeHtml(numberLit)}</span>`;
    } else if (identifier) {
      if (JAVA_KEYWORDS.has(identifier)) {
        result += `<span class="tok-kw">${escapeHtml(identifier)}</span>`;
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(identifier) && identifier !== identifier.toUpperCase()) {
        result += `<span class="tok-type">${escapeHtml(identifier)}</span>`;
      } else {
        result += escapeHtml(identifier);
      }
    } else {
      result += escapeHtml(full);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    result += escapeHtml(line.slice(lastIndex));
  }

  return result;
}

/**
 * Memoized Java highlighter: tokenizes each snippet at most once per session.
 */
export function highlightJava(source, showLineNumbers = true) {
  const cacheKey = `${showLineNumbers ? "1" : "0"}:${source}`;
  const cached = highlightCache.get(cacheKey);
  if (cached !== undefined) return cached;

  const lines = source.split("\n");
  let html;

  if (!showLineNumbers || lines.length <= 2) {
    html = `<span class="code-lc">${lines.map(tokenizeLine).join("\n")}</span>`;
  } else {
    html = `<span class="code-table">${lines
      .map(
        (ln, i) =>
          `<span class="code-line"><span class="code-ln" aria-hidden="true">${i + 1}</span><span class="code-lc">${tokenizeLine(ln) || " "}</span></span>`
      )
      .join("")}</span>`;
  }

  highlightCache.set(cacheKey, html);
  return html;
}

let codeBlockCounter = 0;

export function resetCodeRegistry() {
  codeBlockCounter = 0;
  window.__CODE_SNIPPETS__ = {};
}

export function renderCodeWindow(
  code,
  { filename = "Java", badgeHtml = "", showCopy = true, lineNumbers = true } = {}
) {
  const id = `code-snip-${++codeBlockCounter}`;
  if (!window.__CODE_SNIPPETS__) window.__CODE_SNIPPETS__ = {};
  window.__CODE_SNIPPETS__[id] = code;

  return `
    <div class="code-window">
      <div class="code-toolbar">
        <span class="code-filename"><span class="code-lang-dot" aria-hidden="true"></span>${escapeHtml(filename)} ${badgeHtml}</span>
        ${showCopy ? `<button type="button" class="btn-copy" data-copy-id="${id}" aria-label="Copier le code ${escapeHtml(filename)}">Copier</button>` : ""}
      </div>
      <pre class="code-pre"><code>${highlightJava(code, lineNumbers)}</code></pre>
    </div>
  `;
}
