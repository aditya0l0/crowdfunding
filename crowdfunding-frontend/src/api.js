const API_BASE = 'http://localhost:8080/api';

async function handleRes(res) {
  if (res.status === 204) return null;
  const txt = await res.text();
  try { return txt ? JSON.parse(txt) : null; } catch { return txt; }
}

export async function signup(data) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(await res.text() || 'Signup failed');
  return handleRes(res);
}

export async function login(data) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(await res.text() || 'Login failed');
  return handleRes(res);
}

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/projects`);
  if (!res.ok) throw new Error('Failed to fetch projects');
  return handleRes(res);
}

export async function getProject(id) {
  const res = await fetch(`${API_BASE}/projects/${id}`);
  if (!res.ok) throw new Error('Failed to fetch project');
  return handleRes(res);
}

export async function createProject(project) {
  const res = await fetch(`${API_BASE}/projects`, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(project)
  });
  if (!res.ok) throw new Error(await res.text() || 'Failed to create project');
  return handleRes(res);
}

export async function updateProject(id, project) {
  const res = await fetch(`${API_BASE}/projects/${id}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(project)
  });
  if (!res.ok) throw new Error(await res.text() || 'Failed to update project');
  return handleRes(res);
}

export async function invest(investment) {
  const res = await fetch(`${API_BASE}/investments`, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(investment)
  });
  if (!res.ok) throw new Error(await res.text() || 'Investment failed');
  return handleRes(res);
}

export async function fetchMyProjects(userId) {
  const res = await fetch(`${API_BASE}/projects`);
  if (!res.ok) throw new Error('Failed to fetch projects');
  const all = await handleRes(res);
  return all.filter(p => p.creatorId === userId || (p.creator && p.creator.id === userId));
}

export async function fetchMyInvestments(userId) {
  try {
    const res = await fetch(`${API_BASE}/investments/user/${userId}`);
    if (res.ok) return handleRes(res);
  } catch {}
  const res2 = await fetch(`${API_BASE}/investments`);
  if (!res2.ok) return [];
  const invs = await handleRes(res2);
  return invs.filter(i => i.investor && i.investor.id === userId);
}
