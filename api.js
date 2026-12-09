(function () {
  const base = '';
  async function request(path, options = {}) {
    const res = await fetch(base + path, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      credentials: 'same-origin',
      ...options,
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (_) { data = { raw: text }; }
    if (!res.ok) {
      const msg = (data && (data.error || data.message)) || ('Request failed (' + res.status + ')');
      const err = new Error(msg);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }
  window.EBusAPI = {
    request,
    login(payload) { return request('/api/login', { method: 'POST', body: JSON.stringify(payload) }); },
    logout() { return request('/api/logout', { method: 'POST', body: '{}' }); },
    me() { return request('/api/me'); },
    getProfile() { return request('/api/profile'); },
    saveProfile(payload) { return request('/api/profile', { method: 'POST', body: JSON.stringify(payload) }); },
    getLanguage() { return request('/api/language'); },
    setLanguage(language) { return request('/api/language', { method: 'POST', body: JSON.stringify({ language }) }); },
    submitApplication(payload) { return request('/api/applications', { method: 'POST', body: JSON.stringify(payload) }); },
    listApplications() { return request('/api/applications'); },
    submitFeedback(payload) { return request('/api/feedback', { method: 'POST', body: JSON.stringify(payload) }); },
    submitContact(payload) { return request('/api/contact', { method: 'POST', body: JSON.stringify(payload) }); },
  };
})();
