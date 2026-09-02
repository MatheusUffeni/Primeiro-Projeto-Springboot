export function icon(name, size = 20) {
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    box: '<path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M9 7l1-3h4l1 3m-9 0 1 14h10l1-14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

export function shell(active, content) {
  const nav = (route, label, glyph) => `<a href="${route}" class="nav-link ${active === route ? 'active' : ''}">${icon(glyph, 18)}<span>${label}</span></a>`;
  return `<div class="app-shell"><aside class="sidebar"><a class="brand" href="#/produtos"><b>V</b>vitta</a><nav>${nav('#/produtos', 'Produtos', 'grid')}${nav('#/adicionar-produto', 'Novo produto', 'plus')}</nav><div class="profile"><span>ML</span><div><strong>Minha loja</strong><small>Administrador</small></div></div></aside><section class="workspace"><header><span>Gestão <i>/</i> Produtos</span><button type="button" class="glass-button compact logout-button" data-logout>Sair</button></header>${content}</section></div>`;
}
