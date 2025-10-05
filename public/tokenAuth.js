export async function getAuthenticatedUser() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/login.html";
    return null;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (res.ok && data.success) {
      return data;
    } else {
      localStorage.removeItem("token");
      window.location.href = "/login.html";
      return null;
    }
  } catch (error) {
    console.error("Authentication check failed:", error);
    window.location.href = "/login.html";
    return null;
  }
}
