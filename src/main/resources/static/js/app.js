import { addProduct, hasSession, listProducts, removeProduct, renameProduct, signIn, signOut, signUp } from './api.js';
import { addProductPage } from './pages/add-product.js';
import { loginPage } from './pages/login.js';
import { productsPage } from './pages/products.js';
import { registerPage } from './pages/register.js';

const app = document.querySelector('#app');
let toastTimer;

function notify(message, danger = false) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.className = `toast visible ${danger ? 'danger' : ''}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { element.className = 'toast'; }, 3600);
}

async function render() {
  const route = location.hash || '#/login';
  if (route === '#/login') return app.innerHTML = loginPage();
  if (route === '#/criar-conta') return app.innerHTML = registerPage();
  if (!hasSession()) { location.hash = '#/login'; return; }
  if (route === '#/adicionar-produto') return app.innerHTML = addProductPage();
  app.innerHTML = productsPage([], true);
  try { app.innerHTML = productsPage(await listProducts()); }
  catch (error) { handleApiError(error); }
}

function handleApiError(error) {
  if (error.status === 401 || error.status === 403) { signOut(); location.hash = '#/login'; notify('Sua sessão expirou. Entre novamente.', true); return; }
  app.innerHTML = productsPage([]);
  notify(error.message || 'Não foi possível conectar ao servidor.', true);
}

function openRenameDialog(id, name) {
  const safeName = String(name).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  document.querySelector('[data-rename-dialog]')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div class="modal" data-rename-dialog><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="rename-title"><button type="button" class="glass-button compact dialog-close" data-close-dialog aria-label="Fechar">×</button><em>EDITAR PRODUTO</em><h2 id="rename-title">Alterar nome</h2><p>Escolha um novo nome para este produto.</p><form data-form="rename" data-id="${id}"><label>Novo nome<input name="nome" value="${safeName}" required autofocus /></label><div class="dialog-actions"><button type="button" class="glass-button compact" data-close-dialog>Cancelar</button><button type="submit" class="btn primary">Salvar alteração</button></div></form></section></div>`);
  document.querySelector('[data-rename-dialog] input')?.focus();
}

document.addEventListener('submit', async (event) => {
  const form = event.target.closest('[data-form]');
  if (!form) return;
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  const values = Object.fromEntries(new FormData(form));
  try {
    if (form.dataset.form === 'login') { await signIn(values); location.hash = '#/produtos'; }
    if (form.dataset.form === 'register') { await signUp(values); notify('Conta criada. Faça login para continuar.'); location.hash = '#/login'; }
    if (form.dataset.form === 'product') { await addProduct(values); notify('Produto adicionado com sucesso.'); location.hash = '#/produtos'; }
    if (form.dataset.form === 'rename') { await renameProduct(form.dataset.id, values.nome); document.querySelector('[data-rename-dialog]')?.remove(); notify('Nome do produto alterado.'); render(); }
  } catch (error) { notify(error.message || 'Não foi possível concluir esta ação.', true); button.disabled = false; }
});

document.addEventListener('click', async (event) => {
  if (event.target.closest('[data-logout]')) { signOut(); location.hash = '#/login'; return; }
  if (event.target.closest('[data-close-dialog]')) { document.querySelector('[data-rename-dialog]')?.remove(); return; }
  const rename = event.target.closest('[data-rename]');
  if (rename) { openRenameDialog(rename.dataset.rename, rename.dataset.productName); return; }
  const button = event.target.closest('[data-delete]');
  if (!button || !confirm('Excluir este produto?')) return;
  try { await removeProduct(button.dataset.delete); notify('Produto excluído.'); render(); }
  catch (error) { handleApiError(error); }
});

document.addEventListener('input', (event) => {
  if (!event.target.matches('[data-search]')) return;
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll('[data-product-row]').forEach((row) => row.hidden = !row.dataset.name.includes(query));
});

addEventListener('hashchange', render);
addEventListener('DOMContentLoaded', render);

document.addEventListener('pointermove', (event) => {
  const button = event.target.closest('.btn, .glass-button');
  if (!button) return;
  const bounds = button.getBoundingClientRect();
  button.style.setProperty('--glass-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
  button.style.setProperty('--glass-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
});
