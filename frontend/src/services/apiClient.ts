interface optionsInterface {
    auth?: boolean;
    method?: string;
    body?: string;
    headers?: Record<string, string>;
}
export async function apiClient(url: string, options: optionsInterface = {}) {
    const { auth = true, ...rest } = options;
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(rest.headers || {}),
    };
    if (auth) {
        const token = localStorage.getItem('token');
        if (token) headers['Authorization'] = `Bearer ${token}`;
    }
    const res = await fetch(`https://betterbackend.vercel.app${url}`, {
        ...rest,
        headers,

    });
    let data;
    try {
        data = await res.json();
    } catch {
        data = {};
    }
    console.log(data);

    if (!res.ok) {
        const errorMsg = data && data.message ? data.message : 'Something went wrong';
        throw new Error(errorMsg);
    }
    return data;
}
