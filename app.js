import { supabase } from "./supabase.js";

const account = document.getElementById("account");

account.innerHTML = `
<h2 class="section-title">Your CREOVA account</h2>
<p class="sub">Join the creative community.</p>

<div class="card">
<input id="email" type="email"
placeholder="Email address"
style="width:100%;padding:14px;margin-bottom:12px">

<input id="password" type="password"
placeholder="Password (at least 6 characters)"
style="width:100%;padding:14px;margin-bottom:12px">

<button id="signup" class="btn">Create account</button>
<button id="login" class="btn secondary">Login</button>
<button id="logout" class="btn secondary">Logout</button>

<p id="auth-message" aria-live="polite"></p>
</div>
`;

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("auth-message");

document.getElementById("signup").onclick = async () => {
const { error } = await supabase.auth.signUp({
email: email.value.trim(),
password: password.value
});

message.textContent = error
? error.message
: "Registration submitted! Check your email if confirmation is required.";
};

document.getElementById("login").onclick = async () => {
const { error } = await supabase.auth.signInWithPassword({
email: email.value.trim(),
password: password.value
});

message.textContent = error
? error.message
: "Login successful!";
};

document.getElementById("logout").onclick = async () => {
const { error } = await supabase.auth.signOut();

message.textContent = error
? error.message
: "Logged out!";
};
