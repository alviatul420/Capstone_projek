const backBtn = document.querySelector(".back-btn");
if (backBtn) {
  backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}


const loginBtn = document.querySelector(".login");
const signupBtn = document.querySelector(".signup");

if (loginBtn) loginBtn.addEventListener("click", () => {
  window.location.href = "login.html";
});

if (signupBtn) signupBtn.addEventListener("click", () => {
  window.location.href = "sign.html";
});

const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const password = form.querySelectorAll("input[type='password']")[0].value;
    const konfirmasi = form.querySelectorAll("input[type='password']")[1].value;
    clearErrors();

    let valid = true;
      if (!nama) {
        showError(form.querySelector("input[type='text']"), "Nama lengkap wajib diisi.");
        valid = false;
    }

      if (!email || !email.includes("@")) {
        showError(form.querySelector("input[type='email']"), "Masukkan email yang valid.");
        valid = false;
    } 

    if (password.length < 6) {
      showError(form.querySelectorAll("input[type='password']")[0], "Password minimal 6 karakter.");
      valid = false;
    }

    if (password !== konfirmasi) {
      showError(form.querySelectorAll("input[type='password']")[1], "Password tidak cocok.");
      valid = false;
    }

    if (valid) {
      const btn = form.querySelector("button[type='submit']");
      btn.textContent = "Berhasil! ✓";
      btn.style.background = "linear-gradient(to right, #52c78e, #27a05c)";
      btn.disabled = true;

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    }
  });
}

function showError(input, message) {
  input.style.borderColor = "#e05252";
  input.style.boxShadow = "0 0 0 3px rgba(224,82,82,0.12)";

  const msg = document.createElement("span");
  msg.className = "error-msg";
  msg.textContent = message;
  msg.style.cssText = "color:#e05252; font-size:12px; margin-top:4px; display:block;";
  input.insertAdjacentElement("afterend", msg);
}

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach(el => el.remove());
  document.querySelectorAll("form input").forEach(input => {
    input.style.borderColor = "";
    input.style.boxShadow = "";
  });
}
