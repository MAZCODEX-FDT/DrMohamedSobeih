/** Minimal, safe Markdown for CMS content: ## headings, **bold**, *italic*, - lists, paragraphs. */
function escape(s: string) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function inline(s: string) {
    return escape(s)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(
            /\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,
            '<a href="$2" target="_blank" rel="noopener" class="underline decoration-copper underline-offset-4">$1</a>',
        );
}

export function renderMarkdown(src: string | null | undefined): string {
    if (!src) return '';
    const blocks = src.replace(/\r\n/g, '\n').split(/\n{2,}/);
    return blocks
        .map((block) => {
            const b = block.trim();
            if (b.startsWith('### ')) return `<h3>${inline(b.slice(4))}</h3>`;
            if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
            if (b.startsWith('# ')) return `<h2>${inline(b.slice(2))}</h2>`;
            const lines = b.split('\n');
            if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
                return `<ul>${lines.map((l) => `<li>${inline(l.trim().replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`;
            }
            return `<p>${lines.map(inline).join('<br/>')}</p>`;
        })
        .join('');
}

export default function Markdown({ source, className = '' }: { source: string | null | undefined; className?: string }) {
    return <div className={`prose-clinic ${className}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(source) }} />;
}
