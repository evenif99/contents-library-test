const mainSwiper = new Swiper(".main-swiper", {
    slidesPerView: 1,
    loop: true,

    navigation: {
        prevEl: ".main-prev",
        nextEl: ".main-next",
    },

    on: {
        init(swiper) {
            updateMainCounter(swiper);
        },

        slideChange(swiper) {
            updateMainCounter(swiper);
        },
    },
});

function updateMainCounter(swiper) {
    const current = document.querySelector(".swiper-current");
    const total = document.querySelector(".swiper-total");

    if (current) {
        current.textContent = String(swiper.realIndex + 1).padStart(2, "0");
    }

    if (total) {
        total.textContent = String(swiper.slides.length).padStart(2, "0");
    }
}

const publisherLogos = Array.from(
    { length: 40 },
    (_, index) => `/assets/images/publishers/publisher-logo-${String(index + 1).padStart(2, "0")}.svg`,
);

let publisherSwiper;

/* 참여 출판사 swiper 관리 */
function createPublisherSlides() {
    const wrapper = document.querySelector("#publisherWrapper");

    if (!wrapper) return;

    const isDesktop = window.innerWidth >= 1024;

    /* 삼항 연산자 처리 => 데스크탑: 20개 / 모바일: 10개 */
    const itemsPerSlide = isDesktop ? 20 : 10;

    wrapper.innerHTML = "";

    for (let i = 0; i < publisherLogos.length; i += itemsPerSlide) {
        const group = publisherLogos.slice(i, i + itemsPerSlide);

        const slide = document.createElement("div");
        slide.className = "swiper-slide";

        const grid = document.createElement("div");

        /* 데스크탑&모바일에 따른 grid 분리 */
        grid.className = isDesktop
            ? "grid grid-cols-10 gap-x-8 gap-y-6 px-15"
            : "grid grid-cols-5 gap-x-3 gap-y-5 px-6";

        group.forEach((src, index) => {
            const item = document.createElement("div");

            item.className = "flex items-center justify-center";

            item.innerHTML = `
                <img
                    src="${src}"
                    alt="참여 출판사 ${i + index + 1}"
                    class="h-10 w-full object-contain lg:h-15"
                    >    
                `;
            grid.appendChild(item);
        });

        slide.appendChild(grid);
        wrapper.appendChild(slide);
    }
}

function initPublisherSwiper() {
    if (publisherSwiper) {
        publisherSwiper.destroy(true, true);
    }

    createPublisherSlides();

    const current = document.querySelector(".publisher-current");
    const total = document.querySelector(".publisher-total");

    publisherSwiper = new Swiper(".publisher-swiper", {
        slidesPerView: 1,
        spaceBetween: 0,

        navigation: {
            prevEl: ".publisher-prev",
            nextEl: ".publisher-next",
        },

        on: {
            init(swiper) {
                if (current) {
                    current.textContent = swiper.realIndex + 1;
                }

                if (total) {
                    total.textContent = swiper.slides.length;
                }
            },

            slideChange(swiper) {
                if (current) {
                    current.textContent = swiper.realIndex + 1;
                }
            },
        },
    });
}

let previousPublisherMode = window.innerWidth >= 1024 ? "desktop" : "mobile";

let resizeTimer;

window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        const currentMode = window.innerWidth >= 1024 ? "desktop" : "mobile";

        if (currentMode !== previousPublisherMode) {
            previousPublisherMode = currentMode;

            initPublisherSwiper();
        }
    }, 150);
});

initPublisherSwiper();
