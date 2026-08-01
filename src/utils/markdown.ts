/**
 * Simple, safe Markdown parser utility in Vanilla TypeScript
 */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export function parseMarkdownToHtml(markdown: string): string {
  if (!markdown) return ''

  // Split text into lines
  const lines = markdown.split('\n')
  const htmlLines: string[] = []
  let inList = false
  let inCodeBlock = false

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]

    // Code block toggle (```)
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        htmlLines.push('</code></pre>')
        inCodeBlock = false
      } else {
        if (inList) {
          htmlLines.push('</ul>')
          inList = false
        }
        htmlLines.push('<pre className="md-code-block"><code>')
        inCodeBlock = true
      }
      continue
    }

    if (inCodeBlock) {
      htmlLines.push(escapeHtml(line) + '\n')
      continue
    }

    // Escape raw HTML for non-code lines
    line = escapeHtml(line)

    // Inline formatting: code (`code`), bold (**text**), italic (*text*), link ([text](url))
    line = line.replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>')
    line = line.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    line = line.replace(/\*([^*]+)\*/g, '<em>$1</em>')
    line = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="md-link">$1</a>')

    // Headers (# H1, ## H2, ### H3)
    if (line.startsWith('### ')) {
      if (inList) { htmlLines.push('</ul>'); inList = false }
      htmlLines.push(`<h3 class="md-h3">${line.slice(4)}</h3>`)
      continue
    }
    if (line.startsWith('## ')) {
      if (inList) { htmlLines.push('</ul>'); inList = false }
      htmlLines.push(`<h2 class="md-h2">${line.slice(3)}</h2>`)
      continue
    }
    if (line.startsWith('# ')) {
      if (inList) { htmlLines.push('</ul>'); inList = false }
      htmlLines.push(`<h1 class="md-h1">${line.slice(2)}</h1>`)
      continue
    }

    // Blockquote (> text)
    if (line.startsWith('&gt; ') || line.startsWith('> ')) {
      if (inList) { htmlLines.push('</ul>'); inList = false }
      const quoteText = line.startsWith('&gt; ') ? line.slice(5) : line.slice(2)
      htmlLines.push(`<blockquote class="md-blockquote">${quoteText}</blockquote>`)
      continue
    }

    // List (- item or * item)
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        htmlLines.push('<ul class="md-list">')
        inList = true
      }
      htmlLines.push(`<li>${line.slice(2)}</li>`)
      continue
    }

    if (inList && line.trim() === '') {
      htmlLines.push('</ul>')
      inList = false
      continue
    }

    // Regular paragraph
    if (line.trim() === '') {
      if (inList) { htmlLines.push('</ul>'); inList = false }
      htmlLines.push('<br />')
    } else {
      if (inList) { htmlLines.push('</ul>'); inList = false }
      htmlLines.push(`<p class="md-p">${line}</p>`)
    }
  }

  if (inList) {
    htmlLines.push('</ul>')
  }
  if (inCodeBlock) {
    htmlLines.push('</code></pre>')
  }

  return htmlLines.join('\n')
}
