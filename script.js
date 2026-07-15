document.addEventListener("DOMContentLoaded", () => {
  const slides = [...document.querySelectorAll(".slide")];
  const previousButton = document.getElementById("previousButton");
  const nextButton = document.getElementById("nextButton");
  const currentSlideLabel = document.getElementById("currentSlide");
  const totalSlidesLabel = document.getElementById("totalSlides");
  const progressBar = document.getElementById("progressBar");
  const menu = document.getElementById("slideMenu");
  const menuButton = document.getElementById("menuButton");
  const closeMenuButton = document.getElementById("closeMenuButton");
  const menuBackdrop = document.getElementById("menuBackdrop");
  const menuItems = document.getElementById("slideMenuItems");
  const fullscreenButton = document.getElementById("fullscreenButton");
  let currentIndex = 0;

  totalSlidesLabel.textContent = slides.length;

  slides.forEach((slide, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "menu-item";
    item.innerHTML = `<span class="menu-number">${String(index + 1).padStart(2, "0")}</span><span>${slide.dataset.title || `Slide ${index + 1}`}</span>`;
    item.addEventListener("click", () => { showSlide(index); closeMenu(); });
    menuItems.appendChild(item);
  });

  function showSlide(newIndex) {
    if (newIndex < 0 || newIndex >= slides.length || newIndex === currentIndex) return;
    const movingForward = newIndex > currentIndex;
    const oldSlide = slides[currentIndex];
    oldSlide.classList.remove("active");
    oldSlide.classList.toggle("exit-left", movingForward);
    oldSlide.setAttribute("aria-hidden", "true");
    currentIndex = newIndex;
    const newSlide = slides[currentIndex];
    newSlide.classList.remove("exit-left");
    newSlide.classList.add("active");
    newSlide.setAttribute("aria-hidden", "false");
    updateInterface();
  }

  function updateInterface() {
    currentSlideLabel.textContent = currentIndex + 1;
    progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === slides.length - 1;
    [...menuItems.children].forEach((item, index) => item.classList.toggle("active", index === currentIndex));
    document.title = `${slides[currentIndex].dataset.title} | Interactive Presentation`;
  }

  function openMenu() { menu.classList.add("open"); menuBackdrop.classList.add("show"); menu.setAttribute("aria-hidden", "false"); closeMenuButton.focus(); }
  function closeMenu() { menu.classList.remove("open"); menuBackdrop.classList.remove("show"); menu.setAttribute("aria-hidden", "true"); }
  function toggleFullscreen() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }

  previousButton.addEventListener("click", () => showSlide(currentIndex - 1));
  nextButton.addEventListener("click", () => showSlide(currentIndex + 1));
  menuButton.addEventListener("click", openMenu);
  closeMenuButton.addEventListener("click", closeMenu);
  menuBackdrop.addEventListener("click", closeMenu);
  fullscreenButton.addEventListener("click", toggleFullscreen);
  document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => showSlide(currentIndex + 1)));

  const revealButton = document.getElementById("revealQuestionButton");
  const questions = [...document.querySelectorAll(".reflection-question")];
  const progress = document.getElementById("questionProgress");
  const essentialQuestion = document.getElementById("essentialQuestion");
  let revealedQuestions = 0;

  revealButton?.addEventListener("click", () => {
    if (revealedQuestions < questions.length) {
      questions[revealedQuestions].classList.add("visible");
      questions[revealedQuestions].scrollIntoView({ behavior: "smooth", block: "nearest" });
      revealedQuestions += 1;
      progress.textContent = `Question ${revealedQuestions} of ${questions.length}`;
      revealButton.textContent = revealedQuestions < questions.length ? "Reveal next question" : "Reveal essential question";
      return;
    }
    essentialQuestion.hidden = false;
    essentialQuestion.classList.add("revealed");
    revealButton.disabled = true;
    revealButton.textContent = "Reflection complete";
    essentialQuestion.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.addEventListener("keydown", event => {
    const tag = document.activeElement?.tagName;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
    if (event.key === "ArrowRight" || event.key === "PageDown") showSlide(currentIndex + 1);
    if (event.key === "ArrowLeft" || event.key === "PageUp") showSlide(currentIndex - 1);
    if (event.key === "Home") showSlide(0);
    if (event.key === "End") showSlide(slides.length - 1);
    if (event.key.toLowerCase() === "m") menu.classList.contains("open") ? closeMenu() : openMenu();
    if (event.key.toLowerCase() === "f") toggleFullscreen();
    if (event.key === "Escape") closeMenu();
  });

  updateInterface();
});
