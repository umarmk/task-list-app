const API_BASE_URL = 'http://localhost:3000';

// Shared fetch helper with detailed logs to track end-to-end request flow.
async function apiRequest(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const method = options.method ?? 'GET';
  const startedAt = Date.now();

  console.log('[Frontend -> Backend] Sending request', {
    method,
    url,
    body: options.body,
  });

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });

  const data = await response.json();
  const durationMs = Date.now() - startedAt;

  console.log('[Backend -> Frontend] Received response', {
    method,
    url,
    status: response.status,
    durationMs,
    data,
  });

  if (!response.ok) {
    throw new Error(data.message ?? 'Request failed');
  }

  return data;
}

export function getTasks() {
  return apiRequest('/tasks');
}

export function createTask(title) {
  return apiRequest('/tasks', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}

export function updateTask(id, title, completed) {
  return apiRequest(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ title, completed }),
  });
}

export function patchTask(id, updates) {
  return apiRequest(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

export function deleteTask(id) {
  return apiRequest(`/tasks/${id}`, {
    method: 'DELETE',
  });
}
