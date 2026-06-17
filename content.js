console.log("Feed Loaded");

function showLoadingBird() {

    if (document.getElementById("feed-loading"))
        return;

    const overlay = document.createElement("div");

    overlay.id = "feed-loading";

    overlay.innerHTML = `
        <img src="${chrome.runtime.getURL("bird.png")}" />
    `;

    document.documentElement.appendChild(overlay);

    window.addEventListener("load", () => {

        setTimeout(() => {

            const loading =
                document.getElementById(
                    "feed-loading"
                );

            if (loading)
                loading.remove();

        }, 300);

    });

}

function replaceFavicon() {

    const faviconUrl =
        chrome.runtime.getURL(
            "bird.png"
        );

    document
        .querySelectorAll(
            'link[rel*="icon"]'
        )
        .forEach(el => el.remove());

    const icon =
        document.createElement("link");

    icon.rel = "icon";

    icon.href = faviconUrl;

    document.head.appendChild(icon);

}

function replaceLogo() {

    const homeLinks =
        document.querySelectorAll(
            'a[href="/home"]'
        );

    homeLinks.forEach(link => {

        if (
            link.querySelector(
                "#feed-bird"
            )
        )
            return;

        const bird =
            document.createElement(
                "img"
            );

        bird.id = "feed-bird";

        bird.src =
            chrome.runtime.getURL(
                "bird.png"
            );

        bird.style.width =
            "72px";

        bird.style.height =
            "72px";

        bird.style.objectFit =
            "contain";

        try {

            link.replaceChildren(
                bird
            );

        } catch {}

    });

}

function removeEverything() {

    document
        .querySelectorAll("nav")
        .forEach(el => {

            el.style.display =
                "none";

        });

    document
        .querySelectorAll("aside")
        .forEach(el => {

            el.style.display =
                "none";

        });

    document
        .querySelectorAll(
            '[data-testid="DMDrawer"]'
        )
        .forEach(el => {

            el.remove();

        });

    document
        .querySelectorAll(
            'svg[aria-label="Verified account"]'
        )
        .forEach(el => {

            el.remove();

        });

    const primary =
        document.querySelector(
            '[data-testid="primaryColumn"]'
        );

    if (primary) {

        primary.style.maxWidth =
            "100vw";

        primary.style.width =
            "100vw";

        primary.style.margin =
            "0 auto";

    }

    const main =
        document.querySelector(
            "main"
        );

    if (main) {

        main.style.maxWidth =
            "100vw";

        main.style.width =
            "100vw";

    }

}

function init() {

    showLoadingBird();

    replaceFavicon();

    replaceLogo();

    removeEverything();

}

init();

const observer =
    new MutationObserver(() => {

        replaceFavicon();

        replaceLogo();

        removeEverything();

    });

observer.observe(
    document.documentElement,
    {
        childList: true,
        subtree: true
    }
);