const getPassword = () => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('bizimana_admin');
    if (stored !== 'authenticated') return '';
  }
  return process.env.NEXT_PUBLIC_ADMIN_PASSWORD || '*#B4r*#12@@';
};

const headers = () => ({
  'Content-Type': 'application/json',
  'x-admin-password': getPassword(),
});

export const adminApi = {
  async get(endpoint: string) {
    const res = await fetch(endpoint, { headers: headers() });
    if (!res.ok) throw new Error('Admin API error: ' + res.statusText);
    return res.json();
  },
  async post(endpoint: string, body: unknown) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Admin API error: ' + res.statusText);
    return res.json();
  },
  async put(endpoint: string, body: unknown) {
    const res = await fetch(endpoint, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Admin API error: ' + res.statusText);
    return res.json();
  },
  async delete(endpoint: string) {
    const res = await fetch(endpoint, {
      method: 'DELETE',
      headers: headers(),
    });
    if (!res.ok) throw new Error('Admin API error: ' + res.statusText);
    return res.json();
  },
};
