const JSON_HEADERS = {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
};

async function parseResponse(response) {
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
        const error = new Error(payload?.message || 'Request failed.');
        error.payload = payload;
        throw error;
    }

    return payload;
}

export async function fetchMemes(page = 1) {
    const response = await fetch(`/api/memes?page=${page}`, {
        headers: JSON_HEADERS,
        credentials: 'same-origin',
    });

    return parseResponse(response);
}

export async function createMeme(formData) {
    const response = await fetch('/api/memes', {
        method: 'POST',
        credentials: 'same-origin',
        headers: JSON_HEADERS,
        body: formData,
    });

    return parseResponse(response);
}

export async function removeMeme(id) {
    const response = await fetch(`/api/memes/${id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: JSON_HEADERS,
    });

    return parseResponse(response);
}