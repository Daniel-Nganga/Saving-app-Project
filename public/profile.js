import { getAuthenticatedUser } from "./tokenAuth.js";
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return;
    }

    // Now fetch profile-specific details if needed

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const profile = await res.json();

    if (res.ok && profile.success) {
      document.getElementById("user_name").textContent = profile.fullname;
      document.getElementById("user_name_info").textContent = profile.fullname;
      document.getElementById("user_name_Side").textContent = profile.fullname;
      document.getElementById("email_user").textContent = profile.email;
    }
    // If user already has a profile image, display it
    if (profile.profileImage && profile.profileImage.imageURL) {
      const imgURL = profile.profileImage.imageURL;
      document.getElementById("profileImg").src = imgURL;
      document.getElementById("profileImg1").src = imgURL;
    }

    // Handle Profile Image Upload
    const uploadForm = document.getElementById("uploadForm");

    if (uploadForm) {
      uploadForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formdata = new FormData(uploadForm);

        const uploadRes = await fetch(
          "http://localhost:3000/api/upload/upload-profile",
          {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body: formdata,
          }
        );

        const uploadData = await uploadRes.json();

        if (!uploadRes.ok) {
          alert(uploadData.message || "Upload failed");
          return;
        }

        // Check if the response contains the uploaded profile image
        if (uploadData.user?.profileImage?.imageURL) {
          const newImageURL = uploadData.user.profileImage.imageURL;
          // Update profile images immediately
          document.getElementById("profileImg").src = newImageURL;
          document.getElementById("profileImg1").src = newImageURL;
        } else {
          alert(uploadData.message || "Upload failed");
        }
      });
    }
  } catch (error) {
    console.log(error);
  }
});
