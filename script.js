document.addEventListener("DOMContentLoaded", () => {
  // 1. Interactive Shade Finder
  const colourRows = document.querySelectorAll(".colour-row");
  const finderImg = document.getElementById("finder-img");
  const finderTitle = document.getElementById("finder-title");
  const finderDesc = document.getElementById("finder-desc");
  const finderPrice = document.getElementById("finder-price");

  colourRows.forEach((row) => {
    row.addEventListener("click", () => {
      colourRows.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-checked", "false");
        const radioImg = item.querySelector(".radio-icon");
        if (radioImg) radioImg.src = "assets/radio-unselected.svg";
      });

      row.classList.add("is-active");
      row.setAttribute("aria-checked", "true");
      const activeRadio = row.querySelector(".radio-icon");
      if (activeRadio) activeRadio.src = "assets/radio-selected.svg";

      const { shade, price, desc, img } = row.dataset;
      if (finderImg && img) {
        finderImg.src = img;
        finderImg.alt = shade || "";
      }
      if (finderTitle && shade) finderTitle.textContent = shade;
      if (finderDesc && desc) finderDesc.textContent = desc;
      if (finderPrice && price) finderPrice.textContent = price;
    });
  });

  // 2. Smooth Scroll Reveal Animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
});
