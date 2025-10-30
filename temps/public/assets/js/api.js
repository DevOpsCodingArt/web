/*
  Lightweight fetch helper for calling Node API routes.
*/

const defaultHeaders = {
  "Content-Type": "application/json",
};

export async function apiGet(path, options = {}) {
  const response = await fetch(path, {
    method: "GET",
    headers: { ...defaultHeaders, ...options.headers },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`GET ${path} failed with status ${response.status}`);
  }

  return response.json();
}

export async function apiPost(path, body, options = {}) {
  const response = await fetch(path, {
    method: "POST",
    headers: { ...defaultHeaders, ...options.headers },
    body: JSON.stringify(body),
    ...options,
  });

  if (!response.ok) {
    throw new Error(`POST ${path} failed with status ${response.status}`);
  }

  return response.json();
}

export async function apiPatch(path, body, options = {}) {
  const response = await fetch(path, {
    method: "PATCH",
    headers: { ...defaultHeaders, ...options.headers },
    body: JSON.stringify(body),
    ...options,
  });

  if (!response.ok) {
    throw new Error(`PATCH ${path} failed with status ${response.status}`);
  }

  return response.json();
}

export async function apiDelete(path, options = {}) {
  const response = await fetch(path, {
    method: "DELETE",
    headers: { ...defaultHeaders, ...options.headers },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`DELETE ${path} failed with status ${response.status}`);
  }

  return response.json();
}
