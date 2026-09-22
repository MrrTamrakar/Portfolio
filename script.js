/* =============================================================================
   Dipankar Tamrakar — Portfolio
   ============================================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Small helper — escapes any text coming from projects.json before it is
    // placed into an HTML string. Prevents broken markup (apostrophes in
    // titles used to break the old inline onclick handlers) and injection.
    const esc = (value) => String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    // =========================================================================
    // 1. INTRO LOADER — logo mark, two lines, clouds and birds
    // =========================================================================
    (function runIntro() {
        const loader = document.getElementById("intro-loader");
        if (!loader) return;

        const line1 = document.getElementById("intro-line-1");
        const line2 = document.getElementById("intro-line-2");
        const logoImg = document.getElementById("intro-logo-img");
        const markWrap = logoImg ? logoImg.closest(".intro-mark-wrap") : null;
        const skipBtn = document.getElementById("intro-skip");
        const timers = [];
        let finished = false;

        // Fall back to the "DT" lettering if the logo file is missing.
        if (logoImg && markWrap) {
            if (logoImg.complete && logoImg.naturalWidth === 0) {
                markWrap.classList.add("logo-failed");
            }
            logoImg.addEventListener("error", () => markWrap.classList.add("logo-failed"));
        }

        function finish() {
            if (finished) return;
            finished = true;
            timers.forEach(clearTimeout);
            loader.classList.add("intro-lift");
            document.body.classList.remove("intro-lock");
            setTimeout(() => loader.classList.add("intro-done"), 1000);
        }

        if (skipBtn) skipBtn.addEventListener("click", finish);
        loader.addEventListener("click", (e) => {
            if (e.target.closest(".intro-skip")) return;
            finish();
        });

        if (prefersReducedMotion) {
            loader.style.transition = "none";
            loader.classList.add("intro-lift", "intro-done");
            document.body.classList.remove("intro-lock");
            return;
        }

        document.body.classList.add("intro-lock");
        timers.push(setTimeout(() => line1 && line1.classList.add("visible"), 1150));
        timers.push(setTimeout(() => line2 && line2.classList.add("visible"), 1900));
        timers.push(setTimeout(finish, 3900));
    })();

    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // Footer year, kept current automatically.
    const yearNow = new Date().getFullYear();
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = yearNow;
    document.querySelectorAll(".footer-year").forEach(el => { el.textContent = yearNow; });

    // =========================================================================
    // 2. AMBIENT PARTICLE CANVAS (retina-aware, pauses when tab is hidden)
    // =========================================================================
    (function initAmbientCanvas() {
        const canvas = document.getElementById("ambient-canvas");
        if (!canvas || prefersReducedMotion) return;

        const ctx = canvas.getContext("2d");
        let w = 0, h = 0, rafID = null;

        function size() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        size();

        const count = window.innerWidth < 768 ? 14 : 26;
        const dots = [];
        for (let i = 0; i < count; i++) {
            dots.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.2 + 1,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15
            });
        }

        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (const d of dots) {
                d.x += d.vx; d.y += d.vy;
                if (d.x < 0 || d.x > w) d.vx *= -1;
                if (d.y < 0 || d.y > h) d.vy *= -1;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(0, 122, 255, 0.15)";
                ctx.fill();
            }
            rafID = requestAnimationFrame(draw);
        }
        draw();

        let resizeTimer = null;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(size, 150);
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                if (rafID) cancelAnimationFrame(rafID);
                rafID = null;
            } else if (!rafID) {
                draw();
            }
        });
    })();

    // Pause the persistent background sky / grain / light-sweep whenever the
    // tab isn't visible — no point animating something nobody can see.
    document.addEventListener("visibilitychange", () => {
        document.body.classList.toggle("bg-anim-paused", document.hidden);
    });

    // =========================================================================
    // 2B. BACKGROUND DIMMER — the sky/grain/sweep layer steps back on any
    //     page where the point is to look closely at the work itself:
    //     Designs / Videos / Printing, and every dedicated company page.
    // =========================================================================
    const MEDIA_HEAVY_SECTIONS = new Set(["designs", "videos", "printing"]);
    function setBackgroundDimmed(isDimmed) {
        document.body.classList.toggle("bg-dimmed", !!isDimmed);
    }

    // =========================================================================
    // 3. HEADER STATE ON SCROLL
    // =========================================================================
    (function initHeaderScroll() {
        const headers = document.querySelectorAll(".site-header");
        if (!headers.length) return;
        let ticking = false;
        function update() {
            const scrolled = window.scrollY > 24;
            headers.forEach(h => h.classList.toggle("scrolled", scrolled));
            ticking = false;
        }
        window.addEventListener("scroll", () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
        update();
    })();

    // =========================================================================
    // 4. EXPERIENCE DATA
    //    achievements arrays use a simple format:
    //      - strings starting with a digit + "." become role headings
    //      - every other string becomes a bullet under the nearest heading
    // =========================================================================
    const experienceDetailsData = {
        kaji: {
            title: "Kaji Production",
            role: "Graphic Designer, Motion Designer & Video Editor",
            timeline: "APR 2026 – SEP 2026",
            achievements: [
                "Directing the creative visual identity for high-profile promotional campaigns.",
                "Managing complex project timelines and technical pacing adjustments.",
                "Delivering designs and videos for multiple partner businesses, strengthening brand consistency for Miss Universe Nepal, Bennevis, Bruxelles and 361."
            ],
            letterAsset: null
        },
        paila: {
            title: "Paila Education Consultancy",
            role: "Graphic Designer & Video Editor",
            timeline: "JUN 2025 – JUL 2026",
            achievements: [
                "1. Graphic Designer & Video Editor (Nov 2025 – Jul 2026)",
                "Designed social media posts, educational graphics, podcast videos and promotional visuals.",
                "Created thumbnails, banners and motion graphics to optimise content delivery.",
                "Translated complex admission and visa documentation into clear, visually structured content.",
                "2. Intern (Jun 2025 – Nov 2025)",
                "Produced 100+ educational posts and motion-based graphics.",
                "Edited promotional and podcast videos for various platforms."
            ],
            letterAsset: { path: "assets/paila_letter.jpg", label: "View Paila Experience Letter" }
        },
        kashyap: {
            title: "Kashyap Advisors",
            role: "Graphic Designer & Video Editor",
            timeline: "DEC 2025 – MAY 2026",
            achievements: [
                "Led creative execution for group entities, ensuring a unified visual identity across all platforms.",
                "Developed marketing collateral, promotional campaigns, printing materials and consultancy-focused communication materials.",
                "Produced high-impact marketing videos and social media graphics to lift digital engagement and brand positioning."
            ],
            letterAsset: { path: "assets/kashyap_letter.jpg", label: "View Kashyap Experience Letter" }
        },
        craftalaya: {
            title: "Craftalaya",
            role: "Graphic Designer & Video Editor (Freelance)",
            timeline: "JUN 2024 – NOV 2025",
            achievements: [
                "Designed customisable social media posts, ads and promotional creative assets.",
                "Edited promotional videos using Adobe Premiere Pro and After Effects.",
                "Delivered creative solutions for multiple partner businesses, strengthening brand consistency for Glorious Nepal Consultancy and driving a 15% booking increase for AT Travels & Tours."
            ],
            letterAsset: { path: "assets/craftalaya_letter.jpg", label: "View Craftalaya Experience Letter" }
        },
        sprachschule: {
            title: "Sprachschule Kathmandu",
            role: "Digital Media Coordinator / Junior Assistant Manager / Graphic Designer",
            timeline: "OCT 2024 – NOV 2025",
            achievements: [
                "1. Digital Media Coordinator (Jul 2025 – Nov 2025)",
                "Planned and executed social media content calendars.",
                "Captured and edited event-based media and promotional content.",
                "2. Junior Assistant Manager (Jan 2025 – Jun 2025)",
                "Produced marketing materials including banners, bills and flyers.",
                "Supported on-site event management and provided creative direction.",
                "3. Graphic Designer (Oct 2024 – Dec 2024)",
                "Designed branded social media posts and marketing graphics.",
                "Developed visual assets to support school programmes and official announcements."
            ],
            letterAsset: { path: "assets/sprachschule_letter.jpg", label: "View Sprachschule Experience Letter" }
        }
    };

    // =========================================================================
    // 5. MODAL RENDERER
    // =========================================================================
    function renderAchievements(achievements) {
        const wrapper = document.createElement("div");
        wrapper.classList.add("modal-achievements-wrapper");

        const hasHeadings = achievements.some(line => /^\d+\./.test(line.trim()));

        if (!hasHeadings) {
            const ul = document.createElement("ul");
            ul.classList.add("modal-role-points");
            achievements.forEach(point => {
                const li = document.createElement("li");
                li.textContent = point;
                ul.appendChild(li);
            });
            const block = document.createElement("div");
            block.classList.add("modal-role-block");
            block.appendChild(ul);
            wrapper.appendChild(block);
            return wrapper;
        }

        let currentList = null;

        achievements.forEach(line => {
            if (/^\d+\./.test(line.trim())) {
                const block = document.createElement("div");
                block.classList.add("modal-role-block");

                const heading = document.createElement("div");
                heading.classList.add("modal-role-heading");
                heading.textContent = line;
                block.appendChild(heading);

                currentList = document.createElement("ul");
                currentList.classList.add("modal-role-points");
                block.appendChild(currentList);
                wrapper.appendChild(block);
            } else {
                if (!currentList) {
                    const block = document.createElement("div");
                    block.classList.add("modal-role-block");
                    currentList = document.createElement("ul");
                    currentList.classList.add("modal-role-points");
                    block.appendChild(currentList);
                    wrapper.appendChild(block);
                }
                const li = document.createElement("li");
                li.textContent = line;
                currentList.appendChild(li);
            }
        });

        return wrapper;
    }

    // =========================================================================
    // 6. MODALS — open / close, scroll lock, focus restore
    // =========================================================================
    const detailsModal = document.getElementById("experience-details-modal");
    const credModal = document.getElementById("credential-viewer-modal");
    const lightboxModal = document.getElementById("image-lightbox-modal");
    const modalTitle = document.getElementById("modal-org-title");
    const modalRole = document.getElementById("modal-org-role");
    const modalTimeline = document.getElementById("modal-org-timeline");
    const modalAchievementsContainer = document.getElementById("modal-achievements-list");
    const modalActionArea = document.getElementById("modal-document-action-area");
    const credImg = document.getElementById("document-modal-img");
    const credTitle = document.getElementById("document-modal-title");
    const lightboxImg = document.getElementById("lightbox-img");

    let lastFocused = null;

    function anyModalOpen() {
        return [detailsModal, credModal, lightboxModal]
            .some(m => m && m.classList.contains("active"));
    }
    function syncBodyScroll() {
        document.body.style.overflow = anyModalOpen() ? "hidden" : "";
    }

    window.openDetailsModal = function (key) {
        const item = experienceDetailsData[key];
        if (!item || !detailsModal) return;
        lastFocused = document.activeElement;

        modalTitle.textContent = item.title;
        modalRole.textContent = item.role;
        modalTimeline.textContent = item.timeline;

        modalAchievementsContainer.innerHTML = "";
        modalAchievementsContainer.appendChild(renderAchievements(item.achievements));

        modalActionArea.innerHTML = "";
        if (item.letterAsset) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.classList.add("view-document-btn");
            btn.textContent = item.letterAsset.label;
            btn.addEventListener("click", () => {
                openCredentialModal(item.letterAsset.path, item.letterAsset.label);
            });
            modalActionArea.appendChild(btn);
        }

        detailsModal.classList.add("active");
        syncBodyScroll();
        const closeBtn = detailsModal.querySelector(".document-close-btn");
        if (closeBtn) closeBtn.focus({ preventScroll: true });
    };

    window.closeDetailsModal = function () {
        if (!detailsModal || !detailsModal.classList.contains("active")) return;
        detailsModal.classList.remove("active");
        syncBodyScroll();
        if (lastFocused && !anyModalOpen()) lastFocused.focus({ preventScroll: true });
    };

    window.openCredentialModal = function (imagePath, titleText) {
        if (!credModal || !credImg || !credTitle) return;
        credImg.src = imagePath;
        credImg.alt = titleText || "Experience letter";
        credTitle.textContent = titleText || "Document";
        credModal.classList.add("active");
        syncBodyScroll();
    };

    window.closeCredentialModal = function () {
        if (!credModal || !credModal.classList.contains("active")) return;
        credModal.classList.remove("active");
        syncBodyScroll();
        setTimeout(() => { if (credImg && !credModal.classList.contains("active")) credImg.src = ""; }, 400);
    };

    window.openImageLightbox = function (imagePath, titleText) {
        if (!lightboxModal || !lightboxImg) return;
        lastFocused = document.activeElement;
        lightboxImg.src = imagePath;
        lightboxImg.alt = titleText || "Full size graphic preview";
        lightboxModal.classList.add("active");
        syncBodyScroll();
    };

    window.closeImageLightbox = function () {
        if (!lightboxModal || !lightboxModal.classList.contains("active")) return;
        lightboxModal.classList.remove("active");
        syncBodyScroll();
        setTimeout(() => { if (lightboxImg && !lightboxModal.classList.contains("active")) lightboxImg.src = ""; }, 350);
    };

    // Click on the backdrop closes; clicks inside the panel do not.
    [detailsModal, credModal].forEach(overlay => {
        if (!overlay) return;
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                if (overlay === detailsModal) closeDetailsModal();
                else closeCredentialModal();
            }
        });
    });
    if (lightboxModal) {
        lightboxModal.addEventListener("click", (e) => {
            if (e.target !== lightboxImg) closeImageLightbox();
        });
    }

    document.addEventListener("click", (e) => {
        const closer = e.target.closest("[data-close]");
        if (!closer) return;
        const which = closer.dataset.close;
        if (which === "details") closeDetailsModal();
        if (which === "credential") closeCredentialModal();
        if (which === "lightbox") closeImageLightbox();
    });

    // Escape closes the topmost open layer.
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        if (lightboxModal && lightboxModal.classList.contains("active")) return closeImageLightbox();
        if (credModal && credModal.classList.contains("active")) return closeCredentialModal();
        if (detailsModal && detailsModal.classList.contains("active")) return closeDetailsModal();
    });

    // "Read more details" buttons in the Experience timeline.
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".expand-details-btn[data-exp]");
        if (btn) openDetailsModal(btn.dataset.exp);
    });

    // =========================================================================
    // 7. DATA LOADING — projects.json
    // =========================================================================
    let orgDataStore = [];
    const orgGridElement = document.getElementById("organization-grid");
    const orgSkeleton = document.getElementById("org-loading-skeleton");

    const projectsDataPromise = fetch("projects.json")
        .then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then(data => {
            orgDataStore = Array.isArray(data) ? data : [];
            renderOrganizationGrid(orgDataStore);
            if (orgSkeleton) orgSkeleton.style.display = "none";
            if (orgGridElement) orgGridElement.style.display = "";
            return orgDataStore;
        })
        .catch(err => {
            console.error("Error loading projects:", err);
            if (orgSkeleton) orgSkeleton.style.display = "none";
            if (orgGridElement) {
                orgGridElement.style.display = "";
                orgGridElement.innerHTML =
                    '<p style="color:var(--text-muted);padding:2rem 0;">Could not load projects right now. Please refresh the page.</p>';
            }
            throw err;
        });

    function renderOrganizationGrid(data) {
        if (!orgGridElement) return;
        orgGridElement.innerHTML = "";

        data.forEach((org, index) => {
            const card = document.createElement("div");
            card.className = org.id === "personal" ? "org-card personal-card" : "org-card";
            card.dataset.org = org.id;
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.style.animationDelay = `${Math.min(index * 0.08, 0.5)}s`;

            const logoSrc = org.id === "personal" ? "assets/My-logo.png" : `assets/logos/${org.id}.png`;
            const logoBoxClass = org.id === "personal" ? "glass-ui-logo-box personal-logo-box" : "glass-ui-logo-box";

            card.innerHTML = `
                <div class="org-card-header">
                    <div class="${logoBoxClass}">
                        <img src="${esc(logoSrc)}" alt="${esc(org.organizationName)} logo" class="org-logo-img" loading="lazy">
                    </div>
                </div>
                <h3>${esc(org.organizationName)}</h3>
                <div class="org-role-tag">${esc(org.skillsScope)}</div>
                <p>${esc(org.shortOverview)}</p>
            `;

            const logo = card.querySelector(".org-logo-img");
            logo.addEventListener("error", function handleErr() {
                this.removeEventListener("error", handleErr);
                this.src = "assets/logos/default-logo.png";
            });

            // Cursor-following glow
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
            });

            orgGridElement.appendChild(card);
        });
    }

    // Open a company page (click or keyboard).
    document.addEventListener("click", (e) => {
        const card = e.target.closest(".org-card[data-org]");
        if (card) navigateToDedicatedPage(card.dataset.org);
    });
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const card = e.target.closest && e.target.closest(".org-card[data-org]");
        if (card) { e.preventDefault(); navigateToDedicatedPage(card.dataset.org); }
    });

    // =========================================================================
    // 8. CROSS-COMPANY CATEGORY VIEWS — Designs / Videos / Printing
    // =========================================================================
    const CATEGORY_CONFIG = {
        designs:  { containerId: "designs-container",  skeletonId: "designs-loading-skeleton",  label: "designs" },
        videos:   { containerId: "videos-container",   skeletonId: "videos-loading-skeleton",   label: "videos" },
        printing: { containerId: "printing-container", skeletonId: "printing-loading-skeleton", label: "printed pieces" }
    };
    const renderedCategories = {};

    function isPrintingAsset(asset) {
        if (asset.group && /print/i.test(asset.group)) return true;
        if (asset.title && /print/i.test(asset.title)) return true;
        return false;
    }

    function collectCategoryAssets(section, category) {
        const items = [];
        if (!section) return items;
        if (category === "designs" && section.graphics) {
            section.graphics.forEach(a => { if (!isPrintingAsset(a)) items.push(a); });
        }
        if (category === "printing" && section.graphics) {
            section.graphics.forEach(a => { if (isPrintingAsset(a)) items.push(a); });
        }
        if (category === "videos") {
            if (section.videos) items.push(...section.videos);
            if (section.motion) items.push(...section.motion);
        }
        return items;
    }

    function buildCategoryTile(asset, category) {
        return category === "videos" ? buildVideoTile(asset) : buildGraphicTile(asset);
    }

    function renderCategorySection(category) {
        const config = CATEGORY_CONFIG[category];
        if (!config) return;
        const container = document.getElementById(config.containerId);
        const skeleton = document.getElementById(config.skeletonId);
        if (!container) return;

        let totalCount = 0;
        let companyCount = 0;
        let html = "";

        orgDataStore.forEach(org => {
            const subBlocks = [];

            const companyItems = collectCategoryAssets(org.companySection, category);
            if (companyItems.length) subBlocks.push({ label: null, items: companyItems });

            if (org.clients && org.clients.length) {
                org.clients.forEach(client => {
                    const items = collectCategoryAssets(client, category);
                    if (items.length) subBlocks.push({ label: client.name, items });
                });
            }

            if (!subBlocks.length) return;

            companyCount++;
            const orgItemCount = subBlocks.reduce((sum, b) => sum + b.items.length, 0);
            totalCount += orgItemCount;
            const gridClass = category === "videos" ? "works-grid-layout" : "graphics-grid-layout";

            html += `<div class="category-org-block scroll-reveal">
                <div class="category-org-header">
                    <h3>${esc(org.organizationName)}</h3>
                    <span class="category-org-count">${orgItemCount} ${orgItemCount === 1 ? "piece" : "pieces"}</span>
                </div>`;

            subBlocks.forEach(block => {
                html += `<div class="media-subsection">
                    ${block.label ? `<h4 class="media-subsection-title">${esc(block.label)}</h4>` : ""}
                    <div class="${gridClass}">
                        ${block.items.map(asset => buildCategoryTile(asset, category)).join("")}
                    </div>
                </div>`;
            });

            html += `</div>`;
        });

        if (!html) {
            html = `<p style="color:var(--text-muted);padding:2rem 0;">Nothing here yet.</p>`;
        }

        container.innerHTML = `<div class="category-stat-banner">
                <span class="category-stat-number" data-target="${totalCount}">0</span>
                <span class="category-stat-label">${esc(config.label)} across ${companyCount} ${companyCount === 1 ? "company" : "companies"}</span>
            </div>` + html;

        if (skeleton) skeleton.style.display = "none";

        animateStatCount(container.querySelector(".category-stat-number"));
        attachMediaFallbacks(container);
        setupLazyVideoLoading(container);
        setupScrollReveal(container);
        renderedCategories[category] = true;
    }

    function animateStatCount(el) {
        if (!el) return;
        const target = parseInt(el.dataset.target, 10) || 0;
        if (target === 0) { el.textContent = "0"; return; }
        if (prefersReducedMotion) { el.textContent = `${target}+`; return; }

        const duration = 900;
        const start = performance.now();
        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = progress < 1 ? Math.round(eased * target) : `${target}+`;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // =========================================================================
    // 9. DEDICATED COMPANY PAGE
    // =========================================================================
    const mainPage = document.getElementById("main-portfolio-page");
    const dedicatedPage = document.getElementById("dedicated-work-page");
    const sectionsContainer = document.getElementById("project-sections-container");

    function buildMediaBlocksHTML(section) {
        let html = "";

        if (section.graphics && section.graphics.length > 0) {
            const groups = {};
            const ungrouped = [];

            section.graphics.forEach(asset => {
                if (asset.group) {
                    if (!groups[asset.group]) groups[asset.group] = [];
                    groups[asset.group].push(asset);
                } else {
                    ungrouped.push(asset);
                }
            });

            if (ungrouped.length > 0) {
                html += `<div class="media-subsection scroll-reveal">
                    <h4 class="media-subsection-title">Graphics</h4>
                    <div class="graphics-grid-layout">
                        ${ungrouped.map(buildGraphicTile).join("")}
                    </div>
                </div>`;
            }

            Object.keys(groups).forEach(groupName => {
                html += `<div class="media-subsection scroll-reveal">
                    <h4 class="media-subsection-title">${esc(groupName)}</h4>
                    <div class="graphics-grid-layout">
                        ${groups[groupName].map(buildGraphicTile).join("")}
                    </div>
                </div>`;
            });
        }

        if (section.videos && section.videos.length > 0) {
            html += `<div class="media-subsection scroll-reveal">
                <h4 class="media-subsection-title">Videos</h4>
                <div class="works-grid-layout">
                    ${section.videos.map(buildVideoTile).join("")}
                </div>
            </div>`;
        }

        if (section.motion && section.motion.length > 0) {
            html += `<div class="media-subsection scroll-reveal">
                <h4 class="media-subsection-title">Motion Graphics</h4>
                <div class="works-grid-layout">
                    ${section.motion.map(buildVideoTile).join("")}
                </div>
            </div>`;
        }

        return html;
    }

    function buildGraphicTile(asset) {
        const src = esc(asset.srcID);
        const title = esc(asset.title);
        return `
            <div class="graphic-item-node">
                <div class="graphic-media-box" data-zoom="${src}" data-title="${title}" role="button" tabindex="0" aria-label="Open ${title}">
                    <img src="${src}" alt="${title}" loading="lazy" decoding="async" draggable="false">
                </div>
                <div class="graphic-item-meta"><p title="${title}">${title}</p></div>
            </div>
        `;
    }

    function buildVideoTile(asset) {
        const src = esc(asset.srcID);
        const title = esc(asset.title);
        return `
            <div class="vault-item-node">
                <div class="vault-media-box">
                    <video data-src="${src}" controls controlsList="nodownload noremoteplayback" disablePictureInPicture preload="none" playsinline></video>
                </div>
                <div class="vault-item-meta"><h4>${title}</h4></div>
            </div>
        `;
    }

    // Graceful placeholders when a file is missing, plus portrait video sizing.
    function attachMediaFallbacks(container) {
        container.querySelectorAll(".graphic-media-box img").forEach(img => {
            img.addEventListener("error", () => {
                const box = img.parentNode;
                if (box) {
                    box.innerHTML = '<div class="media-fallback">🎨</div>';
                    box.removeAttribute("data-zoom");
                    box.style.cursor = "default";
                }
            }, { once: true });
        });

        container.querySelectorAll(".vault-media-box video").forEach(video => {
            video.addEventListener("error", () => {
                const box = video.parentNode;
                if (box) box.innerHTML = '<div class="media-fallback">🎬</div>';
            }, { once: true });

            video.addEventListener("loadedmetadata", () => {
                const box = video.parentElement;
                if (!box || !video.videoWidth || !video.videoHeight) return;
                const ratio = video.videoWidth / video.videoHeight;
                if (ratio < 1) {
                    // Portrait / square reels keep their real aspect ratio, uncropped.
                    box.style.paddingTop = `${(1 / ratio) * 100}%`;
                    video.style.objectFit = "contain";
                    box.style.background = "#000";
                }
            });
        });
    }

    // Lightbox from any graphic tile (click or keyboard).
    document.addEventListener("click", (e) => {
        const box = e.target.closest(".graphic-media-box[data-zoom]");
        if (box) openImageLightbox(box.dataset.zoom, box.dataset.title);
    });
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const box = e.target.closest && e.target.closest(".graphic-media-box[data-zoom]");
        if (box) { e.preventDefault(); openImageLightbox(box.dataset.zoom, box.dataset.title); }
    });

    function renderDedicatedPageContent(matchingOrg) {
        if (!sectionsContainer) return;
        sectionsContainer.innerHTML = "";

        if (matchingOrg.companySection) {
            const cs = matchingOrg.companySection;
            const block = document.createElement("div");
            block.classList.add("client-showcase-block", "company-showcase-block");
            block.innerHTML = `
                <div class="client-block-header">
                    <h3>${esc(cs.name)}</h3>
                    <p>${esc(cs.workTypeTag)}</p>
                </div>
                ${buildMediaBlocksHTML(cs)}
            `;
            sectionsContainer.appendChild(block);
        }

        if (matchingOrg.clients && matchingOrg.clients.length > 0) {
            matchingOrg.clients.forEach(client => {
                const block = document.createElement("div");
                block.classList.add("client-showcase-block");
                block.innerHTML = `
                    <div class="client-block-header">
                        <h3>${esc(client.name)}</h3>
                        <p>${esc(client.workTypeTag)}</p>
                    </div>
                    ${buildMediaBlocksHTML(client)}
                `;
                sectionsContainer.appendChild(block);
            });
        }

        attachMediaFallbacks(sectionsContainer);
        setupLazyVideoLoading(sectionsContainer);
        setupScrollReveal(sectionsContainer);
        buildDedicatedMiniNav(sectionsContainer);
    }

    function buildDedicatedMiniNav(container) {
        const miniNav = document.getElementById("dedicated-mini-nav");
        if (!miniNav) return;
        miniNav.innerHTML = "";

        const blocks = container.querySelectorAll(".client-showcase-block");
        if (blocks.length <= 1) return;

        const links = [];
        blocks.forEach((block, idx) => {
            const heading = block.querySelector(".client-block-header h3");
            if (!heading) return;
            const anchorId = `dedicated-block-${idx}`;
            block.id = anchorId;

            const link = document.createElement("a");
            link.href = `#${anchorId}`;
            link.textContent = heading.textContent.trim();
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const target = document.getElementById(anchorId);
                if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
            });
            miniNav.appendChild(link);
            links.push({ link, block });
        });

        // Highlight whichever block is currently in view.
        if ("IntersectionObserver" in window && links.length) {
            const spy = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    links.forEach(l => l.link.classList.toggle("active-jump", l.block === entry.target));
                });
            }, { rootMargin: "-40% 0px -55% 0px" });
            links.forEach(l => spy.observe(l.block));
        }
    }

    function setupScrollReveal(container) {
        const elements = container.querySelectorAll(".scroll-reveal:not(.revealed)");
        if (!elements.length) return;

        if (!("IntersectionObserver" in window) || prefersReducedMotion) {
            elements.forEach(el => el.classList.add("revealed"));
            return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -60px 0px" });

        elements.forEach(el => observer.observe(el));
    }

    function setupLazyVideoLoading(container) {
        const videos = container.querySelectorAll("video[data-src]");
        if (!videos.length) return;

        if (!("IntersectionObserver" in window)) {
            videos.forEach(v => { v.src = v.dataset.src; v.removeAttribute("data-src"); });
            return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const video = entry.target;
                    if (video.dataset.src) {
                        video.src = video.dataset.src;
                        video.removeAttribute("data-src");
                        video.preload = "metadata";
                    }
                    obs.unobserve(video);
                }
            });
        }, { rootMargin: "200px 0px" });

        videos.forEach(v => observer.observe(v));
    }

    let dedicatedPushed = false;

    function showDedicated(matchingOrg) {
        document.getElementById("project-page-title").textContent = matchingOrg.organizationName;
        document.getElementById("project-page-desc").textContent = matchingOrg.shortOverview;
        document.getElementById("project-page-type").textContent = matchingOrg.skillsScope;

        renderDedicatedPageContent(matchingOrg);

        mainPage.classList.add("display-none");
        dedicatedPage.classList.remove("display-none", "sliding-out");
        dedicatedPage.classList.add("sliding-in");
        window.scrollTo(0, 0);
        setBackgroundDimmed(true);
    }

    window.navigateToDedicatedPage = function (orgID) {
        const matchingOrg = orgDataStore.find(item => item.id === orgID);
        if (!matchingOrg || !dedicatedPage || !mainPage) return;
        showDedicated(matchingOrg);
        history.pushState({ page: "dedicated", orgID: orgID, section: currentSection }, "", `#work/${orgID}`);
        dedicatedPushed = true;
    };

    function _exitDedicatedPageSilent() {
        if (!dedicatedPage || !mainPage) return;
        if (dedicatedPage.classList.contains("display-none")) return;
        dedicatedPage.classList.add("display-none");
        dedicatedPage.classList.remove("sliding-in", "sliding-out");
        mainPage.classList.remove("display-none");
    }

    window.exitDedicatedPage = function () {
        if (!dedicatedPage || !mainPage) return;
        if (dedicatedPage.classList.contains("display-none")) return;

        dedicatedPage.classList.remove("sliding-in");
        dedicatedPage.classList.add("sliding-out");

        const wasPushed = dedicatedPushed;
        dedicatedPushed = false;

        setTimeout(() => {
            if (wasPushed) {
                // popstate handler restores the main page for us
                history.back();
            } else {
                // Landed straight on a company URL — no history entry to go back to
                _exitDedicatedPageSilent();
                _showSectionOnly("work");
                history.replaceState({ page: "main", section: "work" }, "", "#work");
            }
        }, 340);
    };

    const backBtn = document.getElementById("back-home-btn");
    if (backBtn) backBtn.addEventListener("click", exitDedicatedPage);
    const dedicatedHome = document.getElementById("dedicated-home-link");
    if (dedicatedHome) dedicatedHome.addEventListener("click", (e) => { e.preventDefault(); exitDedicatedPage(); });

    // =========================================================================
    // 10. SPA ROUTER
    // =========================================================================
    const VALID_SECTIONS = ["work", "designs", "videos", "printing", "experience", "about", "contact"];
    let currentSection = "work";

    function _showSectionOnly(sectionID) {
        document.querySelectorAll(".view-panel").forEach(panel => panel.classList.remove("active"));
        const targetedPanel = document.getElementById(`section-${sectionID}`);
        if (targetedPanel) {
            // Re-trigger the staggered entrance animation on the next frame.
            void targetedPanel.offsetWidth;
            requestAnimationFrame(() => targetedPanel.classList.add("active"));
        }
        document.querySelectorAll(".nav-route").forEach(route => route.classList.remove("active"));
        const activeRouteButton = document.getElementById(`nav-${sectionID}`);
        if (activeRouteButton) {
            activeRouteButton.classList.add("active");
            if (window.innerWidth <= 768 && activeRouteButton.scrollIntoView) {
                activeRouteButton.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
            }
        }
        currentSection = sectionID;
        setBackgroundDimmed(MEDIA_HEAVY_SECTIONS.has(sectionID));

        if (CATEGORY_CONFIG[sectionID] && !renderedCategories[sectionID]) {
            projectsDataPromise.then(() => renderCategorySection(sectionID)).catch(() => {});
        }
    }

    window.switchSection = function (sectionTargetID, pushHistory = true) {
        if (!VALID_SECTIONS.includes(sectionTargetID)) sectionTargetID = "work";

        _exitDedicatedPageSilent();
        closeDetailsModal();
        closeCredentialModal();
        closeImageLightbox();

        const changed = sectionTargetID !== currentSection;
        _showSectionOnly(sectionTargetID);
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });

        if (pushHistory && changed) {
            history.pushState({ section: sectionTargetID, page: "main" }, "", `#${sectionTargetID}`);
            dedicatedPushed = false;
        }
    };

    // Nav clicks + keyboard support
    document.addEventListener("click", (e) => {
        const route = e.target.closest(".nav-route[data-section]");
        if (route) { e.preventDefault(); switchSection(route.dataset.section); }
    });
    document.querySelectorAll(".nav-route[data-section]").forEach(route => {
        route.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                switchSection(route.dataset.section);
            }
        });
    });
    const brandLink = document.getElementById("brand-home-link");
    if (brandLink) brandLink.addEventListener("click", (e) => { e.preventDefault(); switchSection("work"); });

    // ---- Initial route from the URL hash (supports deep links) ----
    (function initialRoute() {
        const hash = (window.location.hash || "").replace(/^#/, "");
        if (hash.startsWith("work/")) {
            const orgID = hash.split("/")[1];
            history.replaceState({ page: "dedicated", orgID: orgID, section: "work" }, "", `#work/${orgID}`);
            projectsDataPromise.then(() => {
                const org = orgDataStore.find(o => o.id === orgID);
                if (org) showDedicated(org);
                else { _showSectionOnly("work"); history.replaceState({ page: "main", section: "work" }, "", "#work"); }
            }).catch(() => {});
            return;
        }

        const section = VALID_SECTIONS.includes(hash) ? hash : "work";
        history.replaceState({ page: "main", section }, "", `#${section}`);
        _showSectionOnly(section);
    })();

    // ---- Browser back / forward ----
    window.addEventListener("popstate", (event) => {
        const state = event.state;

        if (!state) {
            _exitDedicatedPageSilent();
            _showSectionOnly("work");
            return;
        }

        if (state.page === "dedicated") {
            projectsDataPromise.then(() => {
                const matchingOrg = orgDataStore.find(item => item.id === state.orgID);
                if (matchingOrg) { showDedicated(matchingOrg); dedicatedPushed = true; }
            }).catch(() => {});
        } else {
            _exitDedicatedPageSilent();
            _showSectionOnly(state.section || "work");
            window.scrollTo({ top: 0, behavior: "auto" });
        }
    });

    // =========================================================================
    // 11. CONTACT FORM — async submit with feedback
    // =========================================================================
    const contactForm = document.getElementById("contact-form");
    const submitBtn = document.getElementById("form-submit-btn");
    const successMsg = document.getElementById("form-success-msg");
    const errorMsg = document.getElementById("form-error-msg");

    if (contactForm && submitBtn) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            if (successMsg) successMsg.style.display = "none";
            if (errorMsg) errorMsg.style.display = "none";

            submitBtn.disabled = true;
            submitBtn.textContent = "Sending…";

            try {
                const formData = new FormData(contactForm);
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });
                const result = await response.json().catch(() => ({}));

                if (response.ok && result.success) {
                    if (successMsg) successMsg.style.display = "block";
                    contactForm.reset();
                } else if (errorMsg) {
                    errorMsg.style.display = "block";
                }
            } catch (err) {
                console.error("Form submission failed:", err);
                if (errorMsg) errorMsg.style.display = "block";
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            }
        });
    }

    // =========================================================================
    // 12. EXPERIENCE TIMELINE REVEAL
    // =========================================================================
    (function initTimelineReveal() {
        const tracks = document.querySelectorAll(".experience-vertical-track");
        if (!tracks.length) return;

        if (!("IntersectionObserver" in window) || prefersReducedMotion) {
            tracks.forEach(track => {
                track.classList.add("line-revealed");
                track.querySelectorAll(".timeline-node").forEach(n => n.classList.add("node-revealed"));
            });
            return;
        }

        const trackObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const track = entry.target;
                track.classList.add("line-revealed");
                track.querySelectorAll(".timeline-node").forEach((node, i) => {
                    setTimeout(() => node.classList.add("node-revealed"), i * 110);
                });
                obs.unobserve(track);
            });
        }, { threshold: 0.12 });

        tracks.forEach(track => trackObserver.observe(track));
    })();

    // Reveal any static .scroll-reveal blocks already in the markup.
    setupScrollReveal(document);

    // =========================================================================
    // 13. MEDIA PROTECTION — no right-click save, no dragging, no long-press
    // =========================================================================
    document.addEventListener("contextmenu", (e) => {
        if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") e.preventDefault();
    });
    document.addEventListener("dragstart", (e) => {
        if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") e.preventDefault();
    });

    let touchHoldTimer = null;
    document.addEventListener("touchstart", (e) => {
        if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") {
            const target = e.target;
            touchHoldTimer = setTimeout(() => {
                target.style.pointerEvents = "none";
                setTimeout(() => { target.style.pointerEvents = ""; }, 50);
            }, 450);
        }
    }, { passive: true });
    const clearHold = () => { if (touchHoldTimer) { clearTimeout(touchHoldTimer); touchHoldTimer = null; } };
    document.addEventListener("touchend", clearHold, { passive: true });
    document.addEventListener("touchmove", clearHold, { passive: true });

});