const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {
  try {
    const { animate, inView, stagger } = await import(
      "https://cdn.jsdelivr.net/npm/motion@15.0.2/+esm"
    );

    const revealGroups = [
      ".page-hero .container",
      ".about-card",
      ".education-card",
      ".skill-card",
      ".project-card",
      ".certificate-card",
      ".contact-aside .page-card, .contact-form-card"
    ];

    for (const selector of revealGroups) {
      const elements = Array.from(document.querySelectorAll(selector));
      const getDelay = stagger(0.07);

      elements.forEach((element, index) => {
        element.classList.add("motion-pending");

        inView(
          element,
          (target) => {
            target.classList.remove("motion-pending");
            animate(
              target,
              { opacity: [0, 1], y: [18, 0] },
              { duration: 0.55, ease: "easeOut", delay: getDelay(index) }
            );
          },
          { amount: 0.15 }
        );
      });
    }

    const heroItems = Array.from(
      document.querySelectorAll(
        ".hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .hero-text, " +
        ".hero-copy > .hero-actions, .hero-copy > .social-links, " +
        ".hero-copy > .portrait-caption"
      )
    );

    if (heroItems.length) {
      animate(
        heroItems,
        { opacity: [0, 1], y: [18, 0] },
        { duration: 0.55, ease: "easeOut", delay: stagger(0.07) }
      );
    }

    const portrait = document.querySelector(".portrait-wrap");

    if (portrait) {
      animate(
        portrait,
        { opacity: [0, 1], scale: [0.97, 1], y: [12, 0] },
        { duration: 0.7, ease: "easeOut", delay: 0.12 }
      );
    }
  } catch (error) {
    document
      .querySelectorAll(".motion-pending, .motion-photo-pending")
      .forEach((element) => {
        element.classList.remove("motion-pending", "motion-photo-pending");
      });
    console.error("Motion animations could not be initialized.", error);
  }
}
