document.addEventListener("DOMContentLoaded", () => {
  const pageViews = document.querySelectorAll(".page-view");
  const navButtons = document.querySelectorAll(".nav-btn");
  const pageTriggers = document.querySelectorAll("[data-page-target]");
  const hamburgerBtn = document.querySelector(".hamburger-btn");
  const primaryNav = document.getElementById("primary-nav");

  function closeMobileNav() {
    if (!hamburgerBtn || !primaryNav) return;
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("nav-open");
  }

  function toggleMobileNav() {
    if (!hamburgerBtn || !primaryNav) return;
    const isOpen = primaryNav.classList.toggle("nav-open");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  }

  function showPage(pageName) {
    const targetId = `page-${pageName}`;
    const targetPage = document.getElementById(targetId);

    if (!targetPage) return;

    pageViews.forEach((page) => page.classList.remove("active-page"));
    targetPage.classList.add("active-page");

    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-page-target") === pageName);
    });

    closeMobileNav();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMobileNav();
    });
  }

  document.addEventListener("click", (e) => {
    if (
      primaryNav &&
      hamburgerBtn &&
      !primaryNav.contains(e.target) &&
      !hamburgerBtn.contains(e.target)
    ) {
      closeMobileNav();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1240) {
      closeMobileNav();
    }
  });

  pageTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetPage = trigger.getAttribute("data-page-target");
      history.pushState(null, "", `#${targetPage}`);
      showPage(targetPage);
    });
  });

  function handleHashRoute() {
    const hash = window.location.hash.replace("#", "");
    if (hash && document.getElementById(`page-${hash}`)) {
      showPage(hash);
    } else {
      showPage("home");
    }
  }

  window.addEventListener("popstate", handleHashRoute);
  handleHashRoute();

  const languageCards = document.querySelectorAll(".lang-card");
  const statusBanner = document.getElementById("language-status");

  languageCards.forEach((card) => {
    card.addEventListener("click", () => {
      const languageName = card.getAttribute("data-lang");
      statusBanner.textContent = `Selected Language: ${languageName} — ALGOT provides full document translation into ${languageName}.`;
      statusBanner.classList.add("highlighted");
    });
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const directoryGroups = document.querySelectorAll(".directory-group");
  const teamRows = document.querySelectorAll(".team-row");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-filter");

      directoryGroups.forEach((group) => {
        const groupType = group.getAttribute("data-category-group");
        if (category === "all" || groupType === category) {
          group.classList.remove("hidden");
        } else {
          group.classList.add("hidden");
        }
      });

      teamRows.forEach((row) => {
        if (category === "all" || row.getAttribute("data-group") === category) {
          row.classList.remove("hidden");
        } else {
          row.classList.add("hidden");
        }
      });
    });
  });
});