export async function apiGet(path, options = {}) {
  const res = await fetch(path, { ...options, credentials: 'same-origin' });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiPost(path, body, options = {}) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    body: JSON.stringify(body),
    credentials: 'same-origin'
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}


