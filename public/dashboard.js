import { getAuthenticatedUser } from "./tokenAuth.js";

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return; // Already redirected in getAuthenticatedUser()

    console.log("User info:", user);

    // Display user info on the dashboard
    document.getElementById("user_name").textContent = user.fullname;

    document.getElementById("profileImg").src =
      user.profileImage?.imageURL || "default-profile.png";
  } catch (error) {
    console.error("Failed to fetch user:", error);
    window.location.href = "/login.html";
  }
});
