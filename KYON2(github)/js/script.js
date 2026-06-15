


/* =================================================
SCROLL GLOBAL
================================================= */

let scrollLocks = 0;
function lockScroll() {
    scrollLocks++;
    document.body.style.overflow = "hidden";
}
function unlockScroll() {
    scrollLocks = Math.max(0, scrollLocks - 1);
    if (scrollLocks === 0) {
        document.body.style.overflow = "";
    }
}


/* =================================================
IDIOMA
================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("lang-btn");
    const menu = document.getElementById("lang-menu");
    const currentFlag = document.getElementById("current-flag");
    function getSelect() {
        return document.querySelector(".goog-te-combo");
    }
    function waitForSelect(callback) {
        let attempts = 0;
        const interval = setInterval(() => {
            const select = getSelect();
            if (select) {
                clearInterval(interval);
                callback(select);
            }
            if (++attempts > 30) clearInterval(interval);
        }, 200);
    }
    function setLanguage(lang, flag, save = true) {
        waitForSelect(select => {
            select.value = lang;
            select.dispatchEvent(new Event("change", { bubbles: true }));
            if (currentFlag) currentFlag.src = flag;
            if (save) {
                localStorage.setItem("lang", lang);
                localStorage.setItem("flag", flag);
            }
            menu?.classList.remove("show");
        });
    }
    const savedLang = localStorage.getItem("lang");
    const savedFlag = localStorage.getItem("flag");
    if (savedLang && savedFlag) {
        setLanguage(savedLang, savedFlag, false);
    }
    btn?.addEventListener("click", e => {
        e.stopPropagation();
        menu.classList.toggle("show");
    });
    document.addEventListener("click", () => {
        menu?.classList.remove("show");
    });
    document.querySelectorAll("[data-lang]").forEach(el => {
        el.addEventListener("click", () => {
            setLanguage(
                el.dataset.lang,
                el.querySelector("img")?.src
            );
        });
    });
});


/* =================================================
NAVBAR
================================================= */

(function(){
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("nav-menu");
    const overlay = document.getElementById("menu-overlay");
    if(!toggle || !menu || !overlay) return;
    toggle.addEventListener("click", () => {
        const active = menu.classList.toggle("active");
        overlay.classList.toggle("active");

        toggle.textContent = active ? "✕" : "☰";
        active ? lockScroll() : unlockScroll();
    });
    overlay.addEventListener("click", () => {
        menu.classList.remove("active");
        overlay.classList.remove("active");
        toggle.textContent = "☰";
        unlockScroll();
    });
})();


/* =================================================
ANIMACIONES
================================================= */

(function(){
    const elements = document.querySelectorAll(".services article, .service2-card");
    if(!elements.length) return;
    const observer = new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });
    elements.forEach(el => observer.observe(el));
})();


/* =================================================
SHADOW NAVBAR
================================================= */

(function(){
    const header = document.querySelector("header");
    if(!header) return;
    window.addEventListener("scroll", () => {
        header.style.boxShadow = window.scrollY > 20
            ? "0 5px 15px rgba(0,0,0,0.2)"
            : "none";
    });
})();



/* =================================================
DARK MODE
================================================= */

(function(){
    const toggle = document.getElementById("dark-mode-toggle");
    if(!toggle) return;
    const body = document.body;
    const ball = toggle.querySelector(".switch-ball");
    if(localStorage.getItem("theme") === "dark"){
        body.classList.add("dark-mode");
        if(ball) ball.textContent = "🌙";
    }
    toggle.addEventListener("click", () => {
        const dark = body.classList.toggle("dark-mode");
        localStorage.setItem("theme", dark ? "dark" : "light");
        if(ball) ball.textContent = dark ? "🌙" : "☀️";
    });
})();



/* =================================================
SLIDER
================================================= */

(function(){
    document.querySelectorAll(".hero").forEach(hero => {
        const slider = hero.querySelector(".hero-slider");
        const slides = hero.querySelectorAll(".slide");
        const dots = hero.querySelectorAll(".dot");
        if(!slider || !slides.length) return;
        let current = 0;
        let interval;
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        const update = (animate = true) => {
            slider.style.transition = animate ? "transform 0.4s ease" : "none";
            slider.style.transform = `translateX(-${current * 100}%)`;
            dots.forEach(d => d.classList.remove("active"));
            dots[current]?.classList.add("active");
        };
        const next = () => {
            current = (current + 1) % slides.length;
            update();
        };
        const prev = () => {
            current = (current - 1 + slides.length) % slides.length;
            update();
        };
        const reset = () => {
            clearInterval(interval);
            interval = setInterval(next, 5000);
        };
        interval = setInterval(next, 5000);

        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => {
                current = i;
                update();
                reset();
            });
        });
        const start = x => {
            startX = x;
            isDragging = true;
            slider.style.transition = "none";
        };
        const move = x => {
            if(!isDragging) return;
            currentX = x;
            const diff = currentX - startX;
            slider.style.transform =
                `translateX(calc(-${current * 100}% + ${diff}px))`;
        };
        const end = () => {
            if(!isDragging) return;
            const diff = currentX - startX;
            if(Math.abs(diff) > 80){
                diff < 0 ? next() : prev();
            } else {
                update();
            }
            isDragging = false;
            reset();
        };
        slider.addEventListener("mousedown", e => start(e.clientX));
        slider.addEventListener("mousemove", e => move(e.clientX));
        slider.addEventListener("mouseup", end);
        slider.addEventListener("mouseleave", end);
        slider.addEventListener("touchstart", e => start(e.touches[0].clientX));
        slider.addEventListener("touchmove", e => move(e.touches[0].clientX));
        slider.addEventListener("touchend", end);
    });
})();


/* =================================================
MODALES
================================================= */

(function(){
    const openBtns = document.querySelectorAll("[data-modal]");
    const closeBtns = document.querySelectorAll(".close-modal, .modal2-close, .modal4-close");
    const modals = document.querySelectorAll(".modal, .modal2, .modal4");
    function openModal(modal) {
        modal?.classList.add("active");
        lockScroll();
    }
    function closeModal(modal) {
        modal?.classList.remove("active");
        unlockScroll();
    }
    openBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            openModal(document.getElementById(btn.dataset.modal));
        });
    });
    closeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            closeModal(btn.closest(".modal, .modal2, .modal4"));
        });
    });
    modals.forEach(modal => {
        modal.addEventListener("click", e => {
            if(e.target === modal) closeModal(modal);
        });
    });
})();
(function(){
    function initCarousel2(carousel){
    const items = carousel.querySelectorAll(".carousel2-item");
    if(!items.length) return;
    let current = 0;
    let interval;
    let timeoutPause;
    function update(){
        const prevIndex = (current - 1 + items.length) % items.length;
        const nextIndex = (current + 1) % items.length;
        items.forEach((item, i) => {
            const img = item.querySelector("img");
            item.classList.remove("active", "prev", "next");
            if(i === current){
                item.classList.add("active");
            }
            else if(i === prevIndex){
                item.classList.add("prev");
            }
            else if(i === nextIndex){
                item.classList.add("next");
            }
            if(img){
                item.style.setProperty("--img", `url(${img.src})`);
            }
        });
    }
    function next(){
        current = (current + 1) % items.length;
        requestAnimationFrame(update);
    }
    function prev(){
        current = (current - 1 + items.length) % items.length;
        requestAnimationFrame(update);
    }
    function startAuto(){
        stopAuto();
        interval = setInterval(next, 5000);
    }
    function stopAuto(){
        if(interval) clearInterval(interval);
    }
    function pauseAuto(){
        stopAuto();
        clearTimeout(timeoutPause);
        timeoutPause = setTimeout(() => {
            startAuto();
        }, 4000);
    }
    startAuto();
    items.forEach(item => {
        item.addEventListener("click", () => {
            if(item.classList.contains("next")) next();
            else if(item.classList.contains("prev")) prev();
            pauseAuto();
        });
    });
    let startX = 0;
    carousel.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
    });
    carousel.addEventListener("touchend", e => {
        let diff = e.changedTouches[0].clientX - startX;
        if(Math.abs(diff) > 50){
            diff < 0 ? next() : prev();
            pauseAuto();
        }
    });
    update();
    }
    function initSimpleCarousel(carousel){
        const container = carousel.querySelector(".carousel-images");
        const images = container.querySelectorAll("img");
        const prevBtn = carousel.querySelector(".carousel-prev");
        const nextBtn = carousel.querySelector(".carousel-next");
        if(!images.length) return;
        let index = 0;
        function update(){
            images.forEach((img, i) => {
                img.classList.remove("active", "prev", "next");
                if(i === index){
                    img.classList.add("active");
                }
                else if(i === (index - 1 + images.length) % images.length){
                    img.classList.add("prev");
                }
                else if(i === (index + 1) % images.length){
                    img.classList.add("next");
                }
            });
        }
        function next(){
            index = (index + 1) % images.length;
            update();
        }
        function prev(){
            index = (index - 1 + images.length) % images.length;
            update();
        }
        prevBtn?.addEventListener("click", prev);
        nextBtn?.addEventListener("click", next);
        update();
    }
    document.querySelectorAll(".carousel2").forEach(initCarousel2);
    document.querySelectorAll(".carousel").forEach(initSimpleCarousel);
})();



/* =================================================
LIGHTBOX
================================================= */

(function(){
    const lightbox = document.getElementById("project-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    if(!lightbox || !lightboxImg) return;
    let images = [];
    let index = 0;
    window.openLightbox = (imgList, startIndex) => {
        images = Array.from(imgList);
        index = startIndex;
        update();
        lightbox.classList.add("active");
        lockScroll();
    };
    function update(){
        lightboxImg.src = images[index].src;
    }
    document.querySelector(".lightbox-next")?.addEventListener("click", () => {
        index = (index + 1) % images.length;
        update();
    });
    document.querySelector(".lightbox-prev")?.addEventListener("click", () => {
        index = (index - 1 + images.length) % images.length;
        update();
    });
    function close(){
        lightbox.classList.remove("active");
        unlockScroll();
    }
    document.querySelector(".lightbox-close")?.addEventListener("click", close);
    lightbox.addEventListener("click", e => {
        if(e.target === lightbox) close();
    });
})();
(function(){
    const lightbox = document.getElementById("lightbox2");
    if(!lightbox) return;
    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox2-close");
    const nextBtn = lightbox.querySelector(".lightbox2-next");
    const prevBtn = lightbox.querySelector(".lightbox2-prev");
    let images = [];
    let currentIndex = 0;
    function openLightbox(imgList, index){
        images = Array.from(imgList);
        currentIndex = index;
        updateImage();
        lightbox.classList.add("active");
    }
    function updateImage(){
        if(!images.length) return;
        lightboxImg.src = images[currentIndex].src;
    }
    function next(){
        if(!images.length) return;
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
    }
    function prev(){
        if(!images.length) return;
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage();
    }
    function close(){
        lightbox.classList.remove("active");
    }
    nextBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        next();
    });
    prevBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        prev();
    });
    closeBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        close();
    });

    lightbox.addEventListener("click", (e) => {
        if(e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
        if(!lightbox.classList.contains("active")) return;
        if(e.key === "Escape") close();
        if(e.key === "ArrowRight") next();
        if(e.key === "ArrowLeft") prev();
    });

(function(){
    const lightbox = document.getElementById("lightbox2");
    if(!lightbox) return;
    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox2-close");
    const nextBtn = lightbox.querySelector(".lightbox2-next");
    const prevBtn = lightbox.querySelector(".lightbox2-prev");
    let images = [];
    let currentIndex = 0;
    function openLightbox(imgList, index){
        images = Array.from(imgList);
        currentIndex = index;
        update();
        lightbox.classList.add("active");
    }
    function update(){
        if(!images.length) return;
        lightboxImg.src = images[currentIndex].src;
    }
    function next(){
        if(!images.length) return;
        currentIndex = (currentIndex + 1) % images.length;
        update();
    }
    function prev(){
        if(!images.length) return;
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        update();
    }
    function close(){
        lightbox.classList.remove("active");
    }
    nextBtn?.addEventListener("click", next);
    prevBtn?.addEventListener("click", prev);
    closeBtn?.addEventListener("click", close);
    lightbox.addEventListener("click", e => {
        if(e.target === lightbox) close();
    });
    document.addEventListener("keydown", e => {
        if(!lightbox.classList.contains("active")) return;
        if(e.key === "Escape") close();
        if(e.key === "ArrowRight") next();
        if(e.key === "ArrowLeft") prev();
    });
    document.addEventListener("click", (e) => {
        const img = e.target.closest(".carousel-images img");
        if(!img) return;
        const carousel = img.closest(".carousel");
        if(!carousel) return;
        const imgs = carousel.querySelectorAll(".carousel-images img");
        if(!img.classList.contains("active")) return;
            const index = Array.from(imgs).indexOf(img);
            openLightbox(imgs, index);
        });
    })();
})();

(function () {
    document.querySelectorAll(".gallery").forEach(gallery => {
        const images = Array.from(gallery.querySelectorAll(".gallery-img"));
        const prev = gallery.querySelector(".prev");
        const next = gallery.querySelector(".next");
        if (!images.length) return;
        let current = images.findIndex(img => img.classList.contains("active"));
        if (current < 0) current = 0;
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        let transitionLocked = false;
        const update = (animate = true) => {
            const prevIndex = (current - 1 + images.length) % images.length;
            const nextIndex = (current + 1) % images.length;
            images.forEach((img, i) => {
                img.classList.remove("active", "prev", "next", "hidden");
                if (i === current) {
                    img.classList.add("active");
                } else if (i === prevIndex) {
                    img.classList.add("prev");
                } else if (i === nextIndex) {
                    img.classList.add("next");
                } else {
                    img.classList.add("hidden");
                }
                img.style.transition = animate
                    ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, filter 0.55s ease"
                    : "none";
            });
            transitionLocked = true;
            window.setTimeout(() => {
                transitionLocked = false;
            }, 560);
        };
        const show = (i) => {
            current = (i + images.length) % images.length;
            update();
        };
        const nextSlide = () => {
            if (transitionLocked) return;
            show(current + 1);
        };
        const prevSlide = () => {
            if (transitionLocked) return;
            show(current - 1);
        };
        next?.addEventListener("click", () => {
            nextSlide();
        });
        prev?.addEventListener("click", () => {
            prevSlide();
        });
        const start = (x) => {
            startX = x;
            currentX = x;
            isDragging = true;
        };
        const move = (x) => {
            if (!isDragging) return;
            currentX = x;
        };
        const end = () => {
            if (!isDragging) return;
            const diff = currentX - startX;
            if (Math.abs(diff) > 60) {
                diff < 0 ? nextSlide() : prevSlide();
            }
            isDragging = false;
        };
        gallery.addEventListener("mousedown", e => start(e.clientX));
        gallery.addEventListener("mousemove", e => move(e.clientX));
        gallery.addEventListener("mouseup", end);
        gallery.addEventListener("mouseleave", end);
        gallery.addEventListener("touchstart", e => start(e.touches[0].clientX), { passive: true });
        gallery.addEventListener("touchmove", e => move(e.touches[0].clientX), { passive: true });
        gallery.addEventListener("touchend", end);
        update(false);
    });
})();

(function(){
    const btn = document.getElementById("copy-code");
    if(!btn) return;
    btn.addEventListener("click", async () => {
        const active = document.querySelector(".code-block.active");
        if(!active) return;
        const text = active.innerText;
        try {
            await navigator.clipboard.writeText(text);
            btn.textContent = "Copiado ✓";
        } catch (err) {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand("copy");
                btn.textContent = "Copiado ✓";
            } catch {
                btn.textContent = "Error ❌";
            }
            document.body.removeChild(textarea);
        }
        setTimeout(() => {
            btn.textContent = "Copiar código";
        }, 2000);
    });
})();

(function(){
    document.querySelectorAll(".code-tabs").forEach(container => {
        const tabs = container.querySelectorAll(".tab-btn");
        const modal = container.closest(".modal");
        if (!tabs.length || !modal) return;
        const showTab = (tabName) => {
            const blocks = modal.querySelectorAll(".code-block");
            tabs.forEach(tab => {
                tab.classList.toggle("active", tab.dataset.tab === tabName);
            });
            blocks.forEach(block => {
                block.classList.toggle("active", block.id === tabName);
            });
        };
        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                showTab(tab.dataset.tab);
            });
        });
        showTab(tabs[0]?.dataset.tab);
    });
})();



/* =================================================
FORMULARIO CONTACTO
================================================= */

(function(){
    const form = document.getElementById("contact-form");
    if(!form) return;
    const btn = document.getElementById("submit-btn");
    const textarea = form.querySelector("textarea");
    const btnText = btn?.querySelector(".btn-text");
    if(!btn || !textarea || !btnText) return;
    const resize = () => {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    };
    textarea.addEventListener("input", resize);
    resize();
    form.addEventListener("submit", e => {
        e.preventDefault();
        btn.classList.add("loading");
        btnText.textContent = "Enviando...";
        if(typeof emailjs === "undefined"){
            console.error("EmailJS no cargado");
            btnText.textContent = "Error ❌";
            return;
        }
    });
})();



/* =================================================
PROYECTOS DESPLEGABLE
================================================= */

(function(){
    const projectButtons = document.querySelectorAll(".project-btn");
    const projectCloseBtns = document.querySelectorAll(".close-btn");
    projectButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".project-card");
            const extra = card.nextElementSibling;
            const isOpen = extra.classList.contains("active");
            document.querySelectorAll(".project-extra").forEach(e => e.classList.remove("active"));
            document.querySelectorAll(".project-card").forEach(c => c.classList.remove("open"));
            if (!isOpen) {
                extra.classList.add("active");
                card.classList.add("open");
            }
        });
    });
    projectCloseBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const extra = btn.closest(".project-extra");
            const card = extra.previousElementSibling;
            extra.classList.remove("active");
            card?.classList.remove("open");
        });
    });
})();