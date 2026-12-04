/**
 * Makes the tables in a policy's rendered HTML clearer to screen readers and readable on phones:
 * column headers get scope="col", the first cell of each body row becomes a row header, and each
 * table sits in a labeled region that scrolls sideways when it is wider than the screen.
 * The policy text itself is not changed.
 */
const headingPattern = /<h[23][^>]*>([\s\S]*?)<\/h[23]>/g;

function plainText(html: string): string {
    return html.replace(/<[^>]+>/g, '').trim();
}

function labelFor(htmlBefore: string): string {
    const headings = [...htmlBefore.matchAll(headingPattern)];
    const last = headings.at(-1);
    return last ? `Table: ${plainText(last[1])}` : 'Table';
}

function enhanceTable(table: string): string {
    return table
        .replace(/<thead>([\s\S]*?)<\/thead>/, (_match, head: string) => {
            const cells = head
                .replace(/<th>\s*<\/th>/g, '<td></td>')
                .replace(/<th>/g, '<th scope="col">');
            return `<thead>${cells}</thead>`;
        })
        .replace(/<tbody>([\s\S]*?)<\/tbody>/, (_match, body: string) => {
            const rows = body.replace(
                /<tr>(\s*)<td>([\s\S]*?)<\/td>/g,
                '<tr>$1<th scope="row">$2</th>',
            );
            return `<tbody>${rows}</tbody>`;
        });
}

export function enhancePolicyTables(html: string): string {
    return html.replace(/<table>[\s\S]*?<\/table>/g, (table, offset: number) => {
        const label = labelFor(html.slice(0, offset));
        return `<div class="table-scroll" role="region" aria-label="${label}" tabindex="0">${enhanceTable(table)}</div>`;
    });
}
