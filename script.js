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
    // 1. INTRO LOADER — logo mark and two lines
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
        const chipBar = document.querySelector(".mini-nav-bar");
        function update() {
            const scrolled = window.scrollY > 24;
            headers.forEach(h => h.classList.toggle("scrolled", scrolled));
            // The company chip bar only gets its background once it has actually stuck under the header.
            if (chipBar) {
                const stuckAt = parseFloat(getComputedStyle(chipBar).top) || 0;
                chipBar.classList.toggle("is-stuck", chipBar.getBoundingClientRect().top <= stuckAt + 1 && window.scrollY > 24);
            }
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
        trendcrafters: {
            title: "Trend Crafters",
            role: "Graphic Designer & Video Editor",
            timeline: "Aug 2026 – Dec 2026",
            achievements: [
                "Designing social media posts, festive greetings and campaign graphics.",
                "Editing short-form reels for five clients.",
                "Producing print materials such as flyers and banners, and supporting campaigns."
            ],
            letterAsset: { path: "assets/trendcrafters_letter.jpg", label: "View Trend Crafters Experience Letter" }
        },
        kaji: {
            title: "Kaji Production",
            role: "Graphic Designer, Motion Designer & Video Editor",
            timeline: "Apr 2026 – Sep 2026",
            achievements: [
                "Directed the creative visual identity for high-profile promotional campaigns.",
                "Managed complex project timelines and technical pacing adjustments.",
                "Delivered designs and videos for multiple partner businesses, strengthening brand consistency for Miss Universe Nepal, Bennevis, Bruxelles and 361."
            ],
            letterAsset: { path: "assets/kajiproduction_letter.jpg", label: "View Kaji Experience Letter" }
        },
        paila: {
            title: "Paila Education Consultancy",
            role: "Graphic Designer & Video Editor",
            timeline: "Jun 2025 – Jul 2026",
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
            timeline: "Dec 2025 – May 2026",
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
            timeline: "Jun 2024 – Nov 2025",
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
            timeline: "Oct 2024 – Nov 2025",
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

    // Each open popup gets its own history entry, so the phone's Back button
    // closes the popup instead of leaving the page.
    let overlayDepth = 0, overlayClosing = false;
    function pushOverlay() {
        overlayDepth++;
        history.pushState(Object.assign({}, history.state, { overlay: overlayDepth }), "");
    }
    function dismissOverlay(modal, hide) {
        if (!modal || !modal.classList.contains("active") || overlayClosing) return;
        if (history.state && history.state.overlay) { overlayClosing = true; history.back(); }
        else hide();
    }
    // Registered before the router's popstate handler, so it can stop the page re-rendering.
    window.addEventListener("popstate", (event) => {
        overlayClosing = false;
        const depth = (event.state && event.state.overlay) || 0;
        if (depth >= overlayDepth && !depth) return;
        event.stopImmediatePropagation();
        while (overlayDepth > depth) {
            if (lightboxModal.classList.contains("active")) hideLightbox();
            else if (credModal.classList.contains("active")) hideCredential();
            else hideDetails();
            overlayDepth--;
        }
    });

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

        if (!detailsModal.classList.contains("active")) pushOverlay();
        detailsModal.classList.add("active");
        syncBodyScroll();
        const closeBtn = detailsModal.querySelector(".document-close-btn");
        if (closeBtn) closeBtn.focus({ preventScroll: true });
    };

    window.closeDetailsModal = () => dismissOverlay(detailsModal, hideDetails);
    function hideDetails() {
        detailsModal.classList.remove("active");
        syncBodyScroll();
        if (lastFocused && !anyModalOpen()) lastFocused.focus({ preventScroll: true });
    }

    window.openCredentialModal = function (imagePath, titleText) {
        if (!credModal || !credImg || !credTitle) return;
        credImg.src = imagePath;
        credImg.alt = titleText || "Experience letter";
        credTitle.textContent = titleText || "Document";
        if (!credModal.classList.contains("active")) pushOverlay();
        credModal.classList.add("active");
        syncBodyScroll();
        const cb = credModal.querySelector(".document-close-btn");
        if (cb) cb.focus({ preventScroll: true });
    };

    window.closeCredentialModal = () => dismissOverlay(credModal, hideCredential);
    function hideCredential() {
        credModal.classList.remove("active");
        syncBodyScroll();
        setTimeout(() => { if (credImg && !credModal.classList.contains("active")) credImg.src = ""; }, 400);
    }

    window.openImageLightbox = function (imagePath, titleText) {
        if (!lightboxModal || !lightboxImg) return;
        lastFocused = document.activeElement;
        lightboxModal.classList.add("is-loading");
        lightboxImg.onload = lightboxImg.onerror = () => lightboxModal.classList.remove("is-loading");
        lightboxImg.src = imagePath;
        lightboxImg.alt = titleText || "Full size graphic preview";
        if (!lightboxModal.classList.contains("active")) pushOverlay();
        lightboxModal.classList.add("active");
        syncBodyScroll();
        const lb = lightboxModal.querySelector(".lightbox-close-btn");
        if (lb) lb.focus({ preventScroll: true });
    };

    window.closeImageLightbox = () => dismissOverlay(lightboxModal, hideLightbox);
    function hideLightbox() {
        lightboxModal.classList.remove("active");
        syncBodyScroll();
        if (lastFocused && lastFocused.focus && !anyModalOpen()) lastFocused.focus({ preventScroll: true });
        setTimeout(() => { if (lightboxImg && !lightboxModal.classList.contains("active")) lightboxImg.src = ""; }, 350);
    }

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

    // Keep Tab inside whichever dialog is open.
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Tab") return;
        const open = [lightboxModal, credModal, detailsModal].find(m => m && m.classList.contains("active"));
        if (!open) return;
        const items = Array.from(open.querySelectorAll("button, [href], input, [tabindex]:not([tabindex='-1'])"))
            .filter(el => el.getClientRects().length);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (!open.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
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
                    '<p style="color:var(--muted);padding:2rem 0;">Could not load projects right now. Please refresh the page.</p>';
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
            html = `<p style="color:var(--muted);padding:2rem 0;">Nothing here yet.</p>`;
        }

        container.innerHTML = `<div class="category-stat-banner">
                <span class="category-stat-number" data-target="${totalCount}">0</span>
                <span class="category-stat-label">${esc(config.label)} across ${companyCount} ${companyCount === 1 ? "company" : "companies"}</span>
            </div>` + html;

        if (skeleton) skeleton.style.display = "none";

        animateStatCount(container.querySelector(".category-stat-number"));
        attachMediaFallbacks(container);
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

    // ---- Videos: YouTube only. Each tile starts as a thumbnail and the real player
    // loads on click, so a page with dozens of reels stays light and fast. ----
    const YT_HOSTS = new Set(["www.youtube.com", "youtube.com", "www.youtube-nocookie.com"]);

    function parseYouTubeId(raw) {
        try {
            const u = new URL(String(raw), window.location.href);
            if (u.protocol !== "https:" || !YT_HOSTS.has(u.hostname)) return null;
            const m = u.pathname.match(/^\/embed\/([A-Za-z0-9_-]{11})\/?$/);
            return m ? m[1] : null;
        } catch (err) { return null; }
    }

    function buildVideoTile(asset) {
        const id = parseYouTubeId(asset.srcID);
        if (!id) {
            console.warn("Skipped a video: not a valid YouTube embed link.", asset.title, asset.srcID);
            return "";
        }
        const title = esc(asset.title);
        // Optional "ratio": "16:9" (or "1:1", "4:5" ...) in projects.json. Default is vertical 9:16.
        let landscape = "", boxStyle = "";
        const rm = /^(\d{1,2}):(\d{1,2})$/.exec(String(asset.ratio || ""));
        if (rm && +rm[1] > 0 && +rm[2] > 0) {
            boxStyle = ` style="padding-top:${((+rm[2] / +rm[1]) * 100).toFixed(2)}%"`;
            if (+rm[1] > +rm[2]) landscape = " is-landscape";
        }
        return `
            <div class="vault-item-node${landscape}">
                <div class="vault-media-box yt-box is-ready"${boxStyle}>
                    <button type="button" class="yt-facade" data-yt="${id}" data-title="${title}" aria-label="Play video: ${title}">
                        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async" draggable="false">
                        <span class="yt-play" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="vault-item-meta"><h4>${title}</h4></div>
            </div>
        `;
    }

    let activeVideoBox = null;
    function stopActiveVideo() {
        if (activeVideoBox && activeVideoBox._facade) {
            activeVideoBox.replaceChildren(activeVideoBox._facade);
            activeVideoBox.classList.remove("is-playing");
        }
        activeVideoBox = null;
    }

    document.addEventListener("click", (e) => {
        const facade = e.target.closest(".yt-facade");
        if (!facade) return;
        const box = facade.parentElement;
        if (!box || !/^[A-Za-z0-9_-]{11}$/.test(facade.dataset.yt || "")) return;
        stopActiveVideo();

        const frame = document.createElement("iframe");
        frame.src = `https://www.youtube-nocookie.com/embed/${facade.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
        frame.title = facade.dataset.label || facade.dataset.title || "Video";
        frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox");

        box._facade = facade;
        box.classList.add("is-playing");
        box.replaceChildren(frame);
        activeVideoBox = box;
        frame.focus({ preventScroll: true });
    });

    // Graceful placeholders when a file is missing, plus portrait video sizing.
    function attachMediaFallbacks(container) {
        container.querySelectorAll(".graphic-media-box img").forEach(img => {
            if (img.complete) return;
            const box = img.parentNode;
            box.classList.add("is-loading");
            const done = () => box.classList.remove("is-loading");
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
        });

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

        // Unique, readable names for each video button ("Education Reel, video 3 of 11").
        const facades = container.querySelectorAll(".yt-facade");
        facades.forEach((f, i) => {
            const label = `${f.dataset.title}, video ${i + 1} of ${facades.length}`;
            f.dataset.label = label;
            f.setAttribute("aria-label", `Play ${label}`);
            const thumb = f.querySelector("img");
            if (thumb) thumb.addEventListener("error", () => { thumb.style.visibility = "hidden"; }, { once: true });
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
                    const on = links.find(l => l.block === entry.target);
                    if (on) miniNav.scrollTo({ left: on.link.offsetLeft - (miniNav.clientWidth - on.link.offsetWidth) / 2, behavior: prefersReducedMotion ? "auto" : "smooth" });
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
        document.querySelectorAll(".nav-route").forEach(route => { route.classList.remove("active"); route.removeAttribute("aria-current"); });
        const activeRouteButton = document.getElementById(`nav-${sectionID}`);
        if (activeRouteButton) {
            activeRouteButton.classList.add("active");
            activeRouteButton.setAttribute("aria-current", "page");
            // On phones the menu scrolls sideways: bring the active tab into view (without moving the page).
            const bar = activeRouteButton.closest(".navigation-bar");
            if (bar && bar.scrollWidth > bar.clientWidth + 1) {
                const left = activeRouteButton.offsetLeft - (bar.clientWidth - activeRouteButton.offsetWidth) / 2;
                bar.scrollTo({ left, behavior: prefersReducedMotion ? "auto" : "smooth" });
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
        const enterPanel = document.getElementById(`section-${sectionTargetID}`);
        if (enterPanel && changed && !prefersReducedMotion) {
            enterPanel.classList.remove("fade-in"); void enterPanel.offsetWidth; enterPanel.classList.add("fade-in");
        }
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
    const skipLink = document.querySelector(".skip-to-content");
    if (skipLink) skipLink.addEventListener("click", (e) => {
        e.preventDefault();
        const main = document.getElementById("main-content");
        if (main) { main.focus(); main.scrollIntoView({ block: "start" }); }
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
        const restLabel = "Send message";
        let sending = false, doneTimer = null;

        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (sending) return;               // drop double clicks
            sending = true;
            clearTimeout(doneTimer);
            if (successMsg) successMsg.style.display = "none";
            if (errorMsg) errorMsg.style.display = "none";

            submitBtn.style.minWidth = submitBtn.offsetWidth + "px";   // hold width, no shifting
            submitBtn.classList.remove("is-done");
            submitBtn.setAttribute("aria-busy", "true");
            submitBtn.textContent = "Sending…";

            let ok = false;
            try {
                const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(contactForm) });
                const result = await response.json().catch(() => ({}));
                ok = response.ok && !!result.success;
            } catch (err) {
                console.error("Form submission failed:", err);
            }

            sending = false;
            submitBtn.removeAttribute("aria-busy");
            if (ok) {
                if (successMsg) successMsg.style.display = "block";
                contactForm.reset();
                submitBtn.classList.add("is-done");
                submitBtn.textContent = "Sent";
                doneTimer = setTimeout(() => {
                    submitBtn.classList.remove("is-done");
                    submitBtn.textContent = restLabel;
                    submitBtn.style.minWidth = "";
                }, 1200);
            } else {
                if (errorMsg) errorMsg.style.display = "block";
                submitBtn.textContent = restLabel;
                submitBtn.style.minWidth = "";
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
    // 14. BRAND MOTION — cursor-reactive dot grid + scrolling work marquee
    // =========================================================================
    (function initDotGrid() {
        const canvas = document.getElementById("dot-grid");
        if (!canvas) return;
        if (window.matchMedia("(hover: none), (pointer: coarse)").matches) { canvas.style.display = "none"; return; }
        const ctx = canvas.getContext("2d");
        const GAP = 30, RADIUS = 190, R2 = RADIUS * RADIUS, TAU = Math.PI * 2;
        const GOLD = [198, 161, 91], BLUE = [0, 123, 255];
        let w = 0, h = 0, last = 0;
        const m = { x: -999, y: -999, tx: -999, ty: -999 };

        function size() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        // Far dots share one path and one fill; only dots near the cursor are drawn singly.
        function frame(now) {
            m.x += (m.tx - m.x) * 0.14; m.y += (m.ty - m.y) * 0.14;
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = `rgba(230,232,238,${(0.1 + Math.sin(now / 1400) * 0.03).toFixed(3)})`;
            ctx.beginPath();
            const near = [];
            for (let y = GAP / 2; y < h; y += GAP) {
                for (let x = GAP / 2; x < w; x += GAP) {
                    const dx = x - m.x, dy = y - m.y, d2 = dx * dx + dy * dy;
                    if (d2 < R2) { near.push(x, y, d2); continue; }
                    ctx.moveTo(x + 1.1, y); ctx.arc(x, y, 1.1, 0, TAU);
                }
            }
            ctx.fill();
            for (let i = 0; i < near.length; i += 3) {
                const k = 1 - Math.sqrt(near[i + 2]) / RADIUS;
                const col = GOLD.map((g, n) => Math.round(BLUE[n] + (g - BLUE[n]) * k)).join(",");
                ctx.fillStyle = `rgba(${col},${(0.14 + k * 0.85).toFixed(2)})`;
                ctx.beginPath(); ctx.arc(near[i], near[i + 1], 1 + k * 2.6, 0, TAU); ctx.fill();
            }
        }
        size();
        window.addEventListener("resize", () => { size(); if (prefersReducedMotion) frame(0); });
        if (prefersReducedMotion) { frame(0); return; }
        window.addEventListener("pointermove", (e) => { m.tx = e.clientX; m.ty = e.clientY; }, { passive: true });
        document.addEventListener("pointerleave", () => { m.tx = m.ty = -999; });
        (function loop(now) {
            if (!document.hidden && now - last > 32) { last = now; frame(now); }   // ~30fps is plenty for dots
            requestAnimationFrame(loop);
        })(0);
    })();

    (function initMarquee() {
        const band = document.getElementById("work-marquee");
        if (!band) return;

        function makeTile(a, img) {
            const t = document.createElement("div");
            t.className = "marquee-tile";
            t.dir = "ltr";
            t.dataset.zoom = a.srcID;
            t.dataset.title = a.title;
            t.setAttribute("role", "button");
            t.setAttribute("tabindex", "0");
            t.setAttribute("aria-label", `Open ${a.title}`);
            img.alt = a.title;
            img.draggable = false;
            t.appendChild(img);
            return t;
        }

        projectsDataPromise.then((orgs) => {
            // Every non-print graphic in projects.json, each file once. New uploads are picked up automatically.
            const unique = new Map();
            orgs.forEach(org => {
                [org.companySection].concat(org.clients || []).forEach(s =>
                    (s && s.graphics || []).forEach(a => { if (!isPrintingAsset(a)) unique.set(a.srcID, a); }));
            });
            const pool = Array.from(unique.values());
            if (pool.length < 2) return;

            // Shuffle so companies are mixed, then give each row its own half.
            for (let i = pool.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [pool[i], pool[j]] = [pool[j], pool[i]];
            }
            const half = Math.ceil(pool.length / 2);

            const rows = [pool.slice(0, half), pool.slice(half)].map((items, i) => {
                const el = document.createElement("div");
                el.className = "marquee-row";
                if (i === 1) el.dir = "rtl";            // bottom row slides the opposite way
                const track = document.createElement("div");
                track.className = "marquee-track";
                el.appendChild(track);
                band.appendChild(el);
                return { el, track, items, next: 0, offset: 0, speed: i ? 32 : 40, sign: i ? 1 : -1 };
            });

            // Reduced motion: no sliding, just a strip the visitor can scroll.
            if (prefersReducedMotion) {
                rows.forEach(row => {
                    row.el.dir = "ltr";
                    row.items.forEach(a => {
                        const img = new Image();
                        img.loading = "lazy";
                        img.src = a.srcID;
                        row.track.appendChild(makeTile(a, img));
                    });
                });
                band.classList.add("is-running");
                return;
            }

            // Only enough tiles to cover the screen exist at once. Placeholders appear
            // straight away and their images download side by side.
            function fill(row) {
                const target = row.el.offsetWidth + 400;
                while (row.items.length && row.el.offsetWidth && row.track.offsetWidth - row.offset <= target) {
                    const a = row.items[row.next];
                    row.next = (row.next + 1) % row.items.length;
                    const img = new Image();
                    img.decoding = "async";
                    const tile = makeTile(a, img);
                    tile.classList.add("is-loading");
                    img.onload = () => tile.classList.remove("is-loading");
                    img.onerror = () => {                       // skip missing files
                        const at = row.items.indexOf(a);
                        if (at > -1) {
                            row.items.splice(at, 1);
                            if (at < row.next) row.next--;
                            if (row.next >= row.items.length) row.next = 0;
                        }
                        tile.remove();
                    };
                    img.src = a.srcID;
                    row.track.appendChild(tile);
                    band.classList.add("is-running");
                }
            }

            let paused = false, visible = true, last = 0;
            if (window.matchMedia("(hover: hover)").matches) {
                band.addEventListener("mouseenter", () => { paused = true; });
                band.addEventListener("mouseleave", () => { paused = false; });
            }
            band.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) paused = true; });
            band.addEventListener("focusout", () => { paused = false; });
            if ("IntersectionObserver" in window) {
                new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }).observe(band);
            }

            function frame(now) {
                const dt = Math.min((now - last) / 1000, 0.05);
                last = now;
                if (visible && band.offsetWidth) {
                    rows.forEach(row => {
                        fill(row);
                        if (paused || !band.classList.contains("is-running")) return;
                        row.offset += row.speed * dt;
                        const first = row.track.firstElementChild;
                        if (first) {
                            const step = first.offsetWidth + (parseFloat(getComputedStyle(row.track).columnGap) || 0);
                            // Drop a tile once it has fully left the screen.
                            if (row.offset >= step && row.track.children.length > 1) { first.remove(); row.offset -= step; }
                        }
                        row.track.style.transform = `translate3d(${row.sign * row.offset}px,0,0)`;
                    });
                }
                requestAnimationFrame(frame);
            }
            rows.forEach(fill);
            requestAnimationFrame(frame);

            // Extra sideways drift while the page scrolls.
            let ticking = false, limit = 0;
            const measure = () => { limit = Math.max(0, Math.abs(parseFloat(getComputedStyle(rows[0].el).marginLeft)) - 12); };
            measure();
            window.addEventListener("resize", measure);
            function update() {
                const y = Math.min(window.scrollY * 0.35, limit);
                rows.forEach((row, i) => { row.el.style.transform = `translate3d(${i % 2 ? y : -y}px,0,0)`; });
                ticking = false;
            }
            window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
        }).catch(() => {});

        // Marquee tiles open the same lightbox as the graphic tiles.
        const open = (t) => openImageLightbox(t.dataset.zoom, t.dataset.title);
        band.addEventListener("click", (e) => { const t = e.target.closest(".marquee-tile"); if (t) open(t); });
        band.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const t = e.target.closest(".marquee-tile"); if (t) { e.preventDefault(); open(t); }
        });
    })();

    // Keep sticky offsets (company mini-nav, anchor scrolling) tied to the real header height,
    // which changes when the nav wraps on phones.
    (function trackHeaderHeight() {
        const headers = document.querySelectorAll(".site-header");
        const root = document.documentElement;
        const set = () => {
            const visible = Array.from(headers).find(h => h.offsetHeight > 0);
            if (visible) root.style.setProperty("--header-h", visible.offsetHeight + "px");
        };
        set();
        window.addEventListener("resize", set);
        if ("ResizeObserver" in window) {
            const ro = new ResizeObserver(set);
            headers.forEach(h => ro.observe(h));
        }
    })();

});
