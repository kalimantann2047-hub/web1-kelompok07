// Navigasi menu pada layar kecil
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(opened));
  });
}

// Validasi formulir pendaftaran di sisi klien
const registrationForm = document.querySelector("#registrationForm");
if (registrationForm) {
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    registrationForm.querySelectorAll(".form-group").forEach((group) => {
      const field = group.querySelector("input, select, textarea");
      const error = group.querySelector(".field-error");
      if (!field || !error) return;
      error.textContent = "";
      field.removeAttribute("aria-invalid");
      if (field.required && !field.value.trim()) {
        error.textContent = "Bagian ini wajib diisi.";
        field.setAttribute("aria-invalid", "true");
        valid = false;
      } else if (!field.checkValidity()) {
        error.textContent = "Periksa kembali format isian.";
        field.setAttribute("aria-invalid", "true");
        valid = false;
      }
    });
    const feedback = document.querySelector("#formFeedback");
    if (valid) {
      feedback.textContent = "Pendaftaran simulasi berhasil divalidasi. Data tidak dikirim ke server.";
      registrationForm.reset();
    } else {
      feedback.textContent = "Masih ada isian yang perlu diperbaiki.";
    }
  });
}