const USERS_KEY = "liora_users_v1";
const SESSION_KEY = "liora_session_v1";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function setUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function togglePass(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === "password" ? "text" : "password";
}

function registerForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  const error = form.querySelector(".err");
  const email = String(data.email || "").trim().toLowerCase();

  error.textContent = "";
  if (data.password !== data.confirm) {
    error.textContent = "Passwords do not match.";
    return;
  }
  if (String(data.password).length < 8) {
    error.textContent = "Password must be at least 8 characters.";
    return;
  }

  const users = getUsers();
  if (users.some((user) => user.email === email)) {
    error.textContent = "That email is already registered.";
    return;
  }

  users.push({
    fullName: String(data.fullName || "").trim(),
    username: String(data.username || "").trim(),
    email,
    phone: String(data.phone || "").trim(),
    country: data.country || "",
    password: data.password,
    plan: "full-shareholder",
  });
  setUsers(users);
  localStorage.setItem(SESSION_KEY, email);
  location.href = "dashboard.html";
}

function loginForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  const error = form.querySelector(".err");
  const email = String(data.email || "").trim().toLowerCase();
  const user = getUsers().find((item) => item.email === email && item.password === data.password);

  error.textContent = "";
  if (!user) {
    error.textContent = "Login failed. Check your email and password.";
    return;
  }

  localStorage.setItem(SESSION_KEY, email);
  location.href = "dashboard.html";
}

function resetForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  const error = form.querySelector(".err");
  const email = String(data.email || "").trim().toLowerCase();
  const username = String(data.username || "").trim().toLowerCase();

  error.textContent = "";
  if (data.newPassword !== data.confirm) {
    error.textContent = "Passwords do not match.";
    return;
  }
  if (String(data.newPassword).length < 8) {
    error.textContent = "Password must be at least 8 characters.";
    return;
  }

  const users = getUsers();
  const user = users.find((item) => item.email === email && item.username.toLowerCase() === username);
  if (!user) {
    error.textContent = "No Liora account matches that email and username.";
    return;
  }

  user.password = data.newPassword;
  setUsers(users);
  const ok = document.getElementById("ok");
  if (ok) ok.textContent = "Password updated. You can log in with your new password.";
  form.reset();
}

function showTime() {
  const currentTime = document.getElementById("currentTime");
  if (currentTime) currentTime.textContent = new Date().toUTCString();
}

showTime();
