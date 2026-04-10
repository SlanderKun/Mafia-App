const BASE_URL = 'http://localhost:8000';

export const authApi = {
  login: async (data: any) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail?.[0]?.msg || 'Ошибка авторизации');
    }

    return response.json();
  },
};