import { icon, shell } from '../components/layout.js';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const safe = (value) => String(value ?? '').replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);

export function productsPage(products = [], loading = false) {
  const total = products.reduce((sum, product) => sum + (Number(product.preco) || 0), 0);
  const average = products.length ? total / products.length : 0;
  const rows = loading ? '<tr><td colspan="4" class="empty">Carregando produtos...</td></tr>' : products.length ? products.map(productRow).join('') : '<tr><td colspan="4" class="empty">Nenhum produto cadastrado ainda.</td></tr>';
  return shell('#/produtos', `<main class="content"><div class="heading products-heading"><div><em>CATÁLOGO</em><h1>Produtos</h1><p>Gerencie os itens cadastrados na sua loja.</p></div><a href="#/adicionar-produto" class="btn primary">${icon('plus', 18)} Adicionar produto</a></div><section class="stats"><article><span>Produtos cadastrados</span><strong>${products.length}</strong><small>itens no catálogo</small></article><article><span>Valor do catálogo</span><strong>${money.format(total)}</strong><small>soma dos preços cadastrados</small></article><article><span>Preço médio</span><strong>${money.format(average)}</strong><small>por produto</small></article></section><section class="table-card"><div class="tools"><label class="search">${icon('search', 18)}<input data-search placeholder="Buscar por nome" /></label></div><div class="table-wrap"><table><thead><tr><th>Produto</th><th>Identificador</th><th>Preço</th><th class="actions-head">Ações</th></tr></thead><tbody>${rows}</tbody></table></div></section></main>`);
}

function productRow(product) {
  const name = safe(product.nome || 'Produto sem nome');
  const initials = name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase();
  return `<tr data-product-row data-name="${name.toLowerCase()}"><td><div class="product"><b>${initials}</b><strong>${name}</strong></div></td><td><span class="tag">#${safe(product.id)}</span></td><td>${money.format(Number(product.preco) || 0)}</td><td><div class="product-actions"><button type="button" class="glass-button compact" data-rename="${safe(product.id)}" data-product-name="${name}">${icon('edit', 15)} Alterar</button><button type="button" class="glass-button compact destructive" data-delete="${safe(product.id)}" title="Excluir produto">${icon('trash', 15)} Excluir</button></div></td></tr>`;
}
