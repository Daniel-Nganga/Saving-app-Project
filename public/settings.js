import { getAuthenticatedUser } from "./tokenAuth.js";
document.addEventListener("DOMContentLoaded", async () => {
  const user = await getAuthenticatedUser();

  if (!user) return;

  //fetching  settings details

  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/login.html";
  }

  const res = await fetch("http://localhost:3000/api/auth/setting", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  const setting = await res.json();

  if (res.ok && setting.success) {
    document.getElementById("user_name").textContent = setting.fullname;
    document.getElementById("user_name_info").textContent = setting.fullname;
    document.getElementById("user_name_Side").textContent = setting.fullname;
    document.getElementById("email_user").textContent = setting.email;

    //image
    document.getElementById("profileImg").src = setting.profileImage.imageURL;
    document.getElementById("profileImg1").src = setting.profileImage.imageURL;
  }
});
