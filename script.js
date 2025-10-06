document.addEventListener('DOMContentLoaded', () => {

  // === Загрузка файлов ===
  const fileInput = document.getElementById("fileInput");
  const uploadBtn = document.getElementById("uploadBtn");
  const storage = document.getElementById("storage");
  const photoArchive = document.getElementById("photoArchive");

  uploadBtn.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", () => {
    storage.innerHTML = "";
    [...fileInput.files].forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        if (file.type.startsWith("image")) {
          const img = document.createElement("img");
          img.src = e.target.result;

          const saveBtn = document.createElement("button");
          saveBtn.textContent = "Сохранить фото";
          saveBtn.className = "btn";

          storage.appendChild(img);
          storage.appendChild(saveBtn);

          saveBtn.addEventListener("click", () => {
            const clone = img.cloneNode(true);
            photoArchive.appendChild(clone);
            storage.innerHTML = "<p>Фото сохранено в архив</p>";
          });
        } else if (file.type.startsWith("video")) {
          const video = document.createElement("video");
          video.src = e.target.result;
          video.controls = true;
          storage.appendChild(video);
        }
      };
      reader.readAsDataURL(file);
    });
  });

  // === Просмотр фото ===
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const closeModal = document.getElementById("closeModal");

  photoArchive.addEventListener("click", e => {
    if (e.target.tagName === "IMG") {
      modal.style.display = "flex";
      modalImg.src = e.target.src;
    }
  });

  closeModal.addEventListener("click", () => modal.style.display = "none");
  modal.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

  // === Авторизация ===
  const loginBtn = document.getElementById("loginBtn");
  const loginPanel = document.getElementById("loginPanel");
  const closeLogin = document.getElementById("closeLogin");
  const confirmLogin = document.getElementById("confirmLogin");
  const loginName = document.getElementById("loginName");
  const loginPass = document.getElementById("loginPass");

  loginBtn.addEventListener("click", () => { loginPanel.style.display = "flex"; });
  closeLogin.addEventListener("click", () => { loginPanel.style.display = "none"; });

  confirmLogin.addEventListener("click", () => {
    const user = loginName.value.trim();
    const pass = loginPass.value.trim();
    if (user && pass) {
      loginPanel.style.display = "none";
      loginBtn.textContent = user;
      loginBtn.disabled = true;
      loginBtn.style.background = "#28a745";
    } else {
      alert("Введите логин и пароль!");
    }
  });

  // === Валидация формы ===
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const genderInput = document.getElementById("gender");
  const saveBtn = document.getElementById("saveBtn");

  function validate() {
    const valid = nameInput && emailInput && phoneInput && genderInput &&
      nameInput.value.length >= 3 &&
      emailInput.value.includes("@") &&
      /^\+\d{3}-\d{2}-\d{3}-\d{2}-\d{2}$/.test(phoneInput.value) &&
      genderInput.value;
    if(saveBtn) saveBtn.disabled = !valid;
  }

  [nameInput, emailInput, phoneInput, genderInput].forEach(el => { if(el) el.addEventListener("input", validate); });
  if(saveBtn) saveBtn.addEventListener("click", () => alert("Данные сохранены!"));

  // === Кастомный видеоплеер ===
  const video = document.getElementById("video");
  const videoButtons = document.querySelectorAll(".video-list button");

  videoButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-src");
      video.src = src;
      video.play();
    });
  });

  video.addEventListener("click", () => { video.paused ? video.play() : video.pause(); });

  // === Слайдер ===
  const track = document.querySelector('.my-slider-track');
  const slides = document.querySelectorAll('.my-slide');
  const prevBtn = document.querySelector('.my-slider-prev');
  const nextBtn = document.querySelector('.my-slider-next');

  let index = 0;
  const total = slides.length;

  function goToSlide(i) {
    track.style.transform = `translateX(-${i * 300}px)`;
  }

  function nextSlide() { index = (index + 1) % total; goToSlide(index); }
  function prevSlide() { index = (index - 1 + total) % total; goToSlide(index); }

  nextBtn.addEventListener('click', e => { e.stopPropagation(); nextSlide(); });
  prevBtn.addEventListener('click', e => { e.stopPropagation(); prevSlide(); });

  setInterval(nextSlide, 3000);

});
