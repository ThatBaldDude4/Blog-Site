const API_ORIGIN = "http://localhost:8000";

async function refreshToken() {
    const res = await fetch(`${API_ORIGIN}/token`, {
        method: "POST",
        credentials: "include"
    });

    if (!res.ok) {
        if (res.status === 401) {
            localStorage.removeItem("token");
        }
        return false;
    };

    const { accessToken } = await res.json();
    localStorage.setItem("token", accessToken);

    return true;
};

async function authFetch(url, options = {}) {
    const send = () => {
        console.log("sent request");
        const headers = new Headers(options.headers);
        headers.set("Authorization", `Bearer ${localStorage.getItem("token")}`);

        return fetch(url, {...options, headers});
    }
    const res = await send();

    if (res.status === 401) {
        const refreshed = await refreshToken();
        console.log("refreshed");

        if (refreshed) {
            return send();
        }
    }

    return res;
};

export default authFetch;
