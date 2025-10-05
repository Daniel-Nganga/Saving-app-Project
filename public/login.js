const loginForm = document.getElementById("formlogin");

loginForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("login_password").value;

  let emailcheck = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$";
  if (!email.match(emailcheck)) {
    e.preventDefault();
    email_erro.innerHTML = "valid email is required";
  } else {
    email_erro.innerHTML = "";
  }
  try {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    const errormessage = document.getElementById("errormessage");
    if (res.ok && data.success) {
      // Save token for dashboard usage
      localStorage.setItem("token", data.accessToken);
      window.location.href = "/dashboard.html";
    } else {
      errormessage.style.color = "red";
      errormessage.textContent = data.message || "Login failed.";
    }
  } catch (error) {
    errormessage.style.color = "red";
    errormessage.textContent = "Error occured, try again.";
    console.error(error);
    return;
  }
});
