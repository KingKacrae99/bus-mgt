let url;

export async function checkAuthStatus() {
    try {
        url = 'https://business-mgt-api.onrender.com/auth/status'
        const response = await fetch(url, {
            method: 'GET',
            credentials: 'include'
        });
        const data = await response.json();

        return data;
    } catch (error) {
        console.error("message from checkAuthStatus", error);
    }
}
