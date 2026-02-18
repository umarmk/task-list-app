const API_BASE_URL = 'http://localhost:3000';

// Shared fetch helper used by all API calls.
// This centralizes URL building, headers, error handling, and logging.
async function apiRequest(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const method = options.method ?? 'GET';
  const startedAt = Date.now();

  // Log request before sending it to backend.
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

  // Parse JSON response body from backend.
  const data = await response.json();
  const durationMs = Date.now() - startedAt;

  // Log response after backend replies.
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

// GET /tasks
export function getTasks() {
  return apiRequest('/tasks');
}

// POST /tasks
export function createTask(title) {
  return apiRequest('/tasks', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}

// PUT /tasks/:id
export function updateTask(id, title, completed) {
  return apiRequest(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ title, completed }),
  });
}

// PATCH /tasks/:id
export function patchTask(id, updates) {
  return apiRequest(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

// DELETE /tasks/:id
export function deleteTask(id) {
  return apiRequest(`/tasks/${id}`, {
    method: 'DELETE',
  });
}
