const tokenKey = 'vitta-auth-token';
const productsUrl = '/api/produtos';

function headers(withBody = false) {
  const token = sessionStorage.getItem(tokenKey);
  return { ...(withBody ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) };
}

async function request(url, options = {}) {
  const response = await fetch(url, options);
  const type = response.headers.get('content-type') || '';
  const body = type.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) {
    const error = new Error(typeof body === 'object' ? (body.message || body.detail || 'Não foi possível concluir esta ação.') : body || 'Não foi possível concluir esta ação.');
    error.status = response.status;
    throw error;
  }
  return body;
}

export async function signIn({ username, password }) {
  const result = await request('/auth/login', { method: 'POST', headers: headers(true), body: JSON.stringify({ username, password }) });
  sessionStorage.setItem(tokenKey, result.token);
}

export const signUp = ({ username, password }) => request('/auth/register', { method: 'POST', headers: headers(true), body: JSON.stringify({ username, password }) });
export const listProducts = () => request(productsUrl, { headers: headers() });
export const addProduct = ({ nome, preco }) => request(productsUrl, { method: 'POST', headers: headers(true), body: JSON.stringify({ nome, preco: Number(preco) }) });
export const renameProduct = (id, nome) => request(`${productsUrl}/${id}`, { method: 'PUT', headers: headers(true), body: JSON.stringify({ nome }) });
export const removeProduct = (id) => request(`${productsUrl}/${id}`, { method: 'DELETE', headers: headers() });
export const hasSession = () => Boolean(sessionStorage.getItem(tokenKey));
export const signOut = () => sessionStorage.removeItem(tokenKey);
