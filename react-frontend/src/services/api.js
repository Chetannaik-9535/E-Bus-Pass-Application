// ============================================================================
// CENTRALIZED API SERVICE (CONNECTS REACT TO SPRING BOOT REST CONTROLLERS)
// ============================================================================

const API_BASE_URL = 'http://localhost:8080/api';

async function request(endpoint, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });
  } catch (networkErr) {
    const err = new Error(
      'Unable to reach Spring Boot server at http://localhost:8080.'
    );
    err.isNetworkError = true;
    throw err;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const err = new Error(data.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.fieldErrors = data.errors || null;
    throw err;
  }

  return data;
}

// --- Authentication APIs ---
export function loginUserApi(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
}

export function registerUserApi(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

// --- Pass Categories APIs ---
export function fetchCategoriesApi() {
  return request('/categories');
}

// --- Application & Payment Checkout APIs ---
export function submitApplicationAndPayApi(payload) {
  return request('/applications/apply-and-pay', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function fetchApplicationsByEmailApi(email) {
  return request(`/applications?email=${encodeURIComponent(email)}`);
}

// --- Feedback APIs ---
export function fetchFeedbackApi() {
  return request('/feedback');
}

export function submitFeedbackApi(payload) {
  return request('/feedback', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

// --- Contact Us APIs ---
export function submitContactApi(payload) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

// --- Admin / Database Inspection APIs ---
export function fetchAdminUsersApi() {
  return request('/admin/users');
}

export function fetchAdminPassesApi() {
  return request('/admin/passes');
}
