// Keep the full table available when JavaScript is off. Search each long table independently.
const guide = document.querySelector('.guide-links');
if (guide) {
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase(document.documentElement.lang);
  for (const table of document.querySelectorAll('.sl-markdown-content table')) {
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    if (rows.length < 6) continue;
    const values = rows.map(row => normalize(row.textContent));
    const field = document.createElement('label');
    field.className = 'table-search';
    field.dataset.pagefindIgnore = '';
    const input = document.createElement('input');
    input.type = 'search';
    input.autocomplete = 'off';
    const count = document.createElement('output');
    count.setAttribute('aria-live', 'polite');
    field.append(guide.dataset.search, input);
    table.before(field, count);
    const update = () => {
      const terms = normalize(input.value).trim().split(/\s+/);
      let hits = 0;
      rows.forEach((row, index) => {
        row.hidden = !terms.every(term => values[index].includes(term));
        if (!row.hidden) hits++;
      });
      count.textContent = hits + ' / ' + rows.length;
    };
    input.addEventListener('input', update);
    update();
  }
}
