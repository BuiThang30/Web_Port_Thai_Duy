document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".hotspot");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const link = btn.getAttribute("data-link");
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = link;
      }, 300);
    });
  });
});

const backBtnEl = document.querySelector('.back-btn');
if (backBtnEl) {
  backBtnEl.addEventListener('click', () => {
    window.location.href = "/home-nav";
  });
}

const backBtn = document.querySelector('.home-back');
if (backBtn) {
  backBtn.addEventListener('click', () => {
    window.location.href = "/home";
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const homePage = document.querySelector(".page-home");
  const refPage = document.querySelector(".page-ref");
  const refBtns = document.querySelectorAll(".ref-btn");
  const backBtn = document.querySelector(".back-home");
  const cancerBtns = document.querySelectorAll(".cancer-btn");

  // === NÚT REFERENCES ===
  refBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      homePage.classList.remove("active");
      refPage.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // === NÚT BACK ===
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      refPage.classList.remove("active");
      homePage.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // === NÚT CANCER ===
  cancerBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = "/home-nav";
      });
    });
  });
});






