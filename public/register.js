const form = document.getElementById("form-register");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const fullname = document.getElementById("names").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const repeatPassword = document.getElementById("passwordconfirm").value;

  const name_erro = document.getElementById("name_erro");
  const email_erro = document.getElementById("email_erro");
  const password_erro = document.getElementById("password_erro");
  const passwordConfirm_erro = document.getElementById("passwordConfirm_erro");
  const errormessage = document.getElementById("errormessage");

  let hasError = false;
  const emailcheck = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Fullname validation
  if (!fullname) {
    name_erro.textContent = "Name is required";
    hasError = true;
  } else {
    name_erro.textContent = "";
  }

  // Email validation
  if (!email.match(emailcheck)) {
    email_erro.textContent = "Valid email is required";
    hasError = true;
  } else {
    email_erro.textContent = "";
  }

  // Password validation
  if (!password) {
    password_erro.textContent = "Password is required";
    hasError = true;
  } else if (password.length < 8) {
    password_erro.textContent = "Password must be at least 8 characters";
    hasError = true;
  } else {
    password_erro.textContent = "";
  }

  // Repeat password validation
  if (password !== repeatPassword) {
    passwordConfirm_erro.textContent = "Passwords do not match";
    hasError = true;
  } else {
    passwordConfirm_erro.textContent = "";
  }

  if (hasError) return; // Stop form submission if there are errors

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, email, password, repeatPassword }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      errormessage.style.color = "green";
      errormessage.textContent = data.message;
      window.location.href = "/login.html";
    } else {
      errormessage.style.color = "red";
      errormessage.textContent = data.message || "Registration failed.";
    }
  } catch (error) {
    errormessage.style.color = "red";
    errormessage.textContent = "Server returned invalid response.";
    console.error(error);
    return;
  }
});
