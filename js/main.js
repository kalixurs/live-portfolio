document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       CUSTOM CURSOR
    ========================= */

    const cursorDot  = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    if (cursorDot && cursorRing) {
        let mouseX = 0, mouseY = 0;
        let ringX  = 0, ringY  = 0;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top  = mouseY + "px";
        });

        // ring follows with a slight lag
        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            cursorRing.style.left = ringX + "px";
            cursorRing.style.top  = ringY + "px";
            requestAnimationFrame(animateRing);
        };
        animateRing();

        document.addEventListener("mouseleave", () => {
            cursorDot.style.opacity  = "0";
            cursorRing.style.opacity = "0";
        });

        document.addEventListener("mouseenter", () => {
            cursorDot.style.opacity  = "1";
            cursorRing.style.opacity = "1";
        });
    }

    /* =========================
       PARTICLE BACKGROUND
    ========================= */

    const canvas = document.getElementById("particle-canvas");

    if (canvas) {
        const ctx = canvas.getContext("2d");
        let W = canvas.width  = window.innerWidth;
        let H = canvas.height = window.innerHeight;

        window.addEventListener("resize", () => {
            W = canvas.width  = window.innerWidth;
            H = canvas.height = window.innerHeight;
        });

        const PARTICLE_COUNT = 55;
        const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.8 + 0.4,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            alpha: Math.random() * 0.5 + 0.15,
        }));

        const drawParticles = () => {
            ctx.clearRect(0, 0, W, H);

            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(220, 53, 69, ${p.alpha})`;
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0)  p.x = W;
                if (p.x > W)  p.x = 0;
                if (p.y < 0)  p.y = H;
                if (p.y > H)  p.y = 0;
            });

            requestAnimationFrame(drawParticles);
        };

        drawParticles();
    }

    /* =========================
       NAVBAR SCROLL SHADOW
    ========================= */

    const navbar = document.querySelector(".navbar");

    if (navbar) {
        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 40);
        });
    }

    /* =========================
       ACTIVE NAV LINK
    ========================= */

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-link").forEach(link => {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    /* =========================
       NAV MENU SYSTEM
    ========================= */

    const toggle  = document.getElementById("menu-toggle");
    const nav     = document.getElementById("nav-links");
    const overlay = document.querySelector(".overlay");

    if (toggle && nav && overlay) {

        const openMenu = () => {
            nav.classList.add("active");
            overlay.classList.add("active");
            toggle.textContent = "✕";
        };

        const closeMenu = () => {
            nav.classList.remove("active");
            overlay.classList.remove("active");
            toggle.textContent = "☰";
        };

        toggle.addEventListener("click", () => {
            nav.classList.contains("active") ? closeMenu() : openMenu();
        });

        overlay.addEventListener("click", closeMenu);

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", closeMenu);
        });
    }

    /* =========================
       BACK TO TOP
    ========================= */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.classList.toggle("visible", window.scrollY > 300);
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* =========================
       TYPEWRITER EFFECT
    ========================= */

    const textEl = document.getElementById("dynamic-text");

    if (textEl) {
        const texts = [
            "UI/UX Designer",
            "Front-end Developer",
            "Photographer",
            "Videographer",
            "Editor",
            "Gamer"
        ];

        let i = 0;
        let j = 0;

        function type() {
            if (j < texts[i].length) {
                textEl.textContent += texts[i][j++];
                setTimeout(type, 100);
            } else {
                setTimeout(() => {
                    textEl.textContent = "";
                    j = 0;
                    i = (i + 1) % texts.length;
                    type();
                }, 2000);
            }
        }

        type();
    }

    /* =========================
       CERTIFICATE SCROLL
    ========================= */

    const certScroll = document.querySelector(".cert-scroll");
    const leftBtn    = document.querySelector(".cert-nav.left");
    const rightBtn   = document.querySelector(".cert-nav.right");

    if (certScroll && leftBtn && rightBtn) {

        const getCardWidth = () => {
            const card = certScroll.querySelector(".cert-card");
            if (!card) return 260;
            const gap = parseInt(getComputedStyle(certScroll).gap) || 20;
            return card.offsetWidth + gap;
        };

        rightBtn.addEventListener("click", () => {
            certScroll.scrollBy({ left: getCardWidth(), behavior: "smooth" });
        });

        leftBtn.addEventListener("click", () => {
            certScroll.scrollBy({ left: -getCardWidth(), behavior: "smooth" });
        });
    }

    /* =========================
       CERTIFICATE MODAL
    ========================= */

    const modal      = document.getElementById("certModal");
    const modalImg   = document.getElementById("certModalImg");
    const modalVideo = document.getElementById("certModalVideo");
    const closeBtn   = document.getElementById("certClose");

    if (modal && modalImg && closeBtn) {

        const closeModal = () => {
            modal.classList.remove("active");
            if (modalVideo) {
                modalVideo.pause();
                modalVideo.removeAttribute("src");
                modalVideo.style.display = "none";
            }
            modalImg.style.display = "none";
            modalImg.src = "";
        };

        document.querySelectorAll(".cert-card").forEach(item => {
            item.addEventListener("click", () => {
                const type = item.getAttribute("data-type");
                const src  = item.getAttribute("data-src");

                // link type — open in new tab, no modal
                if (type === "link" && src) {
                    window.open(src, "_blank");
                    return;
                }

                // reset both viewers first
                modalImg.style.display = "none";
                modalImg.src = "";
                if (modalVideo) {
                    modalVideo.style.display = "none";
                    modalVideo.pause();
                    modalVideo.removeAttribute("src");
                }

                if (type === "video" && src && modalVideo) {
                    modalVideo.src = src;
                    modalVideo.style.display = "block";
                } else {
                    // image type or index.html cert cards (no data-type)
                    const imgEl = item.querySelector("img");
                    modalImg.src = src || (imgEl ? imgEl.src : "");
                    modalImg.style.display = "block";
                }

                modal.classList.add("active");
            });
        });

        closeBtn.addEventListener("click", closeModal);

        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });

        // close on Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeModal();
        });
    }

    /* =========================
       SCROLL REVEAL
    ========================= */

    const revealEls = document.querySelectorAll(".reveal, .reveal-stagger");

    if (revealEls.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => revealObserver.observe(el));
    }

    /* =========================
       SKILL BAR ANIMATION
    ========================= */

    const skillFills = document.querySelectorAll(".skill-fill");

    if (skillFills.length) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fill   = entry.target;
                    const target = fill.style.getPropertyValue("--target-width")
                                   || fill.getAttribute("data-width");

                    // read inline width set in HTML as data-width fallback
                    if (!fill.getAttribute("data-width")) {
                        // parse the width already set in HTML
                        const w = fill.getAttribute("style") || "";
                        const match = w.match(/width:\s*([\d.]+%)/);
                        if (match) fill.setAttribute("data-width", match[1]);
                    }

                    // set to 0 first (already default in CSS), then animate
                    const finalW = fill.getAttribute("data-width") || "0%";
                    fill.style.width = "0%";
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            fill.style.width = finalW;
                        });
                    });

                    skillObserver.unobserve(fill);
                }
            });
        }, { threshold: 0.3 });

        skillFills.forEach(fill => skillObserver.observe(fill));
    }

    /* =========================
       CONTACT FORM STATUS
    ========================= */

    const contactForm = document.querySelector(".contact-form");
    const formStatus  = document.getElementById("form-status");

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector("[type='submit']");
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Sending…";
            submitBtn.disabled = true;

            formStatus.textContent = "";
            formStatus.className = "form-status";

            try {
                const data = new FormData(contactForm);
                const res  = await fetch(contactForm.action, {
                    method: "POST",
                    body: data,
                    headers: { "Accept": "application/json" }
                });

                if (res.ok) {
                    formStatus.textContent = "✓ Message sent! I'll get back to you soon.";
                    formStatus.classList.add("success");
                    contactForm.reset();
                } else {
                    throw new Error("Server error");
                }
            } catch {
                formStatus.textContent = "✕ Something went wrong. Please try again.";
                formStatus.classList.add("error");
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

});