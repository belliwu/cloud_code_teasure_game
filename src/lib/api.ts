// ---- Auth API ----

export interface AuthResponse {
  token: string;
  username: string;
}

export interface ApiError {
  error: string;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) {
    throw new Error((data as ApiError).error || 'Request failed');
  }
  return data as T;
}

export const authApi = {
  signup: (username: string, password: string) =>
    request<AuthResponse>('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }),

  signin: (username: string, password: string) =>
    request<AuthResponse>('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }),
};

// ---- Scores API ----

export interface ScoreRecord {
  id: number;
  score: number;
  result: 'win' | 'loss' | 'tie';
  played_at: string;
}

export const scoresApi = {
  save: (score: number, result: 'win' | 'loss' | 'tie', token: string) =>
    request<ScoreRecord>('/api/scores', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ score, result }),
    }),

  getHistory: (token: string) =>
    request<ScoreRecord[]>('/api/scores', {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
