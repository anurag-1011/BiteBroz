const API_BASE = "http://localhost:5000";

// -------- AUTH TOKEN HELPERS --------
export function getToken() {
  return localStorage.getItem("token");
}

export function setToken(token) {
  localStorage.setItem("token", token);
}

export function removeToken() {
  localStorage.removeItem("token");
}

export async function apiGet(url) {
  const res = await fetch(API_BASE + url, {
    headers: {
      Authorization: "Bearer " + getToken()
    }
  });

  return res.json();
}

export async function apiPost(url, body) {
  const res = await fetch(API_BASE + url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + getToken()
    },
    body: JSON.stringify(body)
  });

  return res.json();
}
