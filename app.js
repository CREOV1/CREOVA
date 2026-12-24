const account = document.getElementById("account");

if (!account) {
  console.error("Account section not found");
} else {
  account.innerHTML = `
    <h2 class="section-title">CREOVA ACCOUNT</h2>
    <p class="sub">Join the creative community.</p>

    <div class="card">
      <input id="email" type="email" placeholder="Email address"
        style="width:100%;padding:14px;margin-bottom:12px">

      <input id="password" type="password" placeholder="Password"
        style="width:100%;padding:14px;margin-bottom:12px">

      <button id="signup" class="btn">Create account</button>
      <button id="login" class="btn secondary">Login</button>
      <button id="logout" class="btn secondary">Logout</button>

      <p id="auth-message"></p>
    </div>
  `;

  const message = document.getElementById("auth-message");

  async function getSupabase() {
    const module = await import("./supabase.js");
    return module.supabase;
  }

  document.getElementById("signup").onclick = async () => {
    try {
      message.textContent = "Registering...";
      const supabase = await getSupabase();
      const { error } = await supabase.auth.signUp({
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
      });
      message.textContent = error ? error.message :
        "Registration submitted! Check your email.";
    } catch (error) {
      message.textContent = "Error: " + error.message;
    }
  };

  document.getElementById("login").onclick = async () => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.signInWithPassword({
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
      });
      message.textContent = error ? error.message : "Login successful!";
    } catch (error) {
      message.textContent = "Error: " + error.message;
    }
  };

  document.getElementById("logout").onclick = async () => {
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.auth.signOut();
      message.textContent = error ? error.message : "Logged out!";
    } catch (error) {
      message.textContent = "Error: " + error.message;
    }
  };
}

