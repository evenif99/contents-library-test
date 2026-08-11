/* lucide icon => svg icon으로 변환 */
function initLucide() {
    if (typeof lucide !== "undefined") {
        lucide.createIcons({
            attrs: {
                "stroke-width": 1.5,
            },
        });
    }
}

/* 모바일 메뉴 */
function initMobileMenu() {
    const menuButton = document.querySelector("#menuButton");
    const mobileMenu = document.querySelector("#mobileMenu");

    if (!menuButton || !mobileMenu) return;

    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        const nextOpen = !isOpen;

        menuButton.setAttribute("aria-expanded", String(nextOpen));

        mobileMenu.classList.toggle("max-h-0", !nextOpen);
        mobileMenu.classList.toggle("max-h-120", nextOpen);
        mobileMenu.classList.toggle("opacity", !nextOpen);
        mobileMenu.classList.toggle("opacity-100", nextOpen);

        document.body.classList.toggle("overflow-hidden", nextOpen);
    });
}

$(document).ready(function () {
    $("#header").load("/components/header.html", function () {
        initLucide();
        initMobileMenu();
    });

    $("#footer").load("/components/footer.html", initLucide);

    $("#paginatino").load("/components/paginatino.html", initLucide);

    $("#top_menu").load("/components/top_menu.html", initLucide);

    $("#pop_up").load("/components/pop_up.html", function () {
        initLucide();
    });

    initLucide();
});
