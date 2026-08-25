var html = document.documentElement;
// ********************************************

//1 Navbar Active
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll(".nav-links a");
var navbarHight = document.getElementById("header").offsetHeight;

window.addEventListener("scroll", function () {

    var currentSection = "";

    for (var i = 0; i < sections.length; i++) {

        var section = sections[i];

        var sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - navbarHight) {
            currentSection = section.getAttribute("id");
        }

    }

    for (var i = 0; i < navLinks.length; i++) {

        var link = navLinks[i];

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    }

});
// **************************************************

//2 Dark / Light Theme
var themeToggleBtn = document.getElementById("theme-toggle-button");

var savedTheme = localStorage.getItem("portfolio-theme");


if (savedTheme) {

    if (savedTheme === "dark") {

        html.classList.add("dark");

    } else {

        html.classList.remove("dark");

    }
}


themeToggleBtn.addEventListener("click", function () {

    if (html.classList.contains("dark")) {

        html.classList.remove("dark");
        localStorage.setItem("portfolio-theme", "light");

    } else {

        html.classList.add("dark");
        localStorage.setItem("portfolio-theme", "dark");

    }

});
// ***********************************

// 3 Portfolio Tabs
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");
var activeButton = document.querySelector(".portfolio-filter.active");

for (let i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener("click", function () {

        // for (var x = 0; x < filterButtons.length; x++) {
        //     filterButtons[x].classList.remove("bg-linear-to-r");
        //     filterButtons[x].classList.remove("from-primary");
        //     filterButtons[x].classList.remove("to-secondary");
        //     filterButtons[x].classList.remove("text-white");
        // }

        // filterButtons[i].classList.add("active");
        // filterButtons[i].classList.add("bg-linear-to-r");
        // filterButtons[i].classList.add("from-primary");
        // filterButtons[i].classList.add("to-secondary");
        // filterButtons[i].classList.add("text-white");

        activeButton.classList.remove("active");
        activeButton.classList.remove("bg-linear-to-r");
        activeButton.classList.remove("from-primary");
        activeButton.classList.remove("to-secondary");
        activeButton.classList.remove("text-white");

        activeButton = filterButtons[i];

        activeButton.classList.add("active");
        activeButton.classList.add("bg-linear-to-r");
        activeButton.classList.add("from-primary");
        activeButton.classList.add("to-secondary");
        activeButton.classList.add("text-white");


        var filter = filterButtons[i].getAttribute("data-filter");

        for (var x = 0; x < portfolioItems.length; x++) {

            if (filter === "all" || portfolioItems[x].getAttribute("data-category") === filter
            ) {
                portfolioItems[x].classList.remove("hidden");
            } else {
                portfolioItems[x].classList.add("hidden");
            }

        }

    });

}
// ***************************************************

// 4 Testimonials Carousel
var nextbtn = document.getElementById("next-testimonial");
var prevbtn = document.getElementById("prev-testimonial");

var indicators = document.querySelectorAll(".carousel-indicator");

var activeIndicator = indicators[0];
activeIndicator.classList.add("bg-accent");
activeIndicator.classList.remove("bg-slate-400");
activeIndicator.classList.remove("dark:bg-slate-600");
var index = 0;


function moveCarousel(newIndex) {

    index = newIndex;


    if (index > indicators.length - 1) {

        index = 0;

    }


    if (index < 0) {

        index = indicators.length - 1;

    }

    var sizeCard = document.querySelector(".testimonial-card").offsetWidth;
    document.getElementById("testimonials-carousel").style.transform = `translateX(${sizeCard * index}px)`;

    // for (var x = 0; x < indicators.length; x++) {
    //     indicators[x].classList.remove("bg-accent");
    //     indicators[x].classList.add("bg-slate-400");
    //     indicators[x].classList.add("dark:bg-slate-600");
    // }
    
    // indicators[index].classList.add("bg-accent");
    // indicators[index].classList.remove("bg-slate-400");
    // indicators[index].classList.remove("dark:bg-slate-600");

    

    activeIndicator.classList.remove("bg-accent");
    activeIndicator.classList.add("bg-slate-400");
    activeIndicator.classList.add("dark:bg-slate-600");

    activeIndicator = indicators[index];

    activeIndicator.classList.add("bg-accent");
    activeIndicator.classList.remove("bg-slate-400");
    activeIndicator.classList.remove("dark:bg-slate-600");


}


// Next
nextbtn.addEventListener("click", function () {

    moveCarousel(index + 1);

});


// Previous
prevbtn.addEventListener("click", function () {

    moveCarousel(index - 1);

});


// indicators
for (let i = 0; i < indicators.length; i++) {

    indicators[i].addEventListener("click", function () {

        moveCarousel(i);

    });

}
// ***************************************************

// 5 Settings Sidebar
var settingsButton = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var sizeSidebar = settingsSidebar.offsetWidth;

var closeButton = document.getElementById("close-settings")

settingsButton.addEventListener("click", function () {

    settingsSidebar.classList.remove("translate-x-full");
    settingsButton.style.transform = `translateY(-50%) translateX(-${sizeSidebar}px)`;

});

closeButton.addEventListener("click", function () {

    settingsSidebar.classList.add("translate-x-full");
    settingsButton.style.transform = `translateY(-50%) translateX(0)`;

});

document.addEventListener("click", function (e) {

    if (
        !settingsSidebar.contains(e.target) &&
        !settingsButton.contains(e.target)
    ) {

        settingsSidebar.classList.add("translate-x-full");

        settingsButton.style.transform = `translateY(-50%) translateX(0)`;

    }

});
// *************************

// 6. Fonts
var fontButtons = document.querySelectorAll(".font-option");

var activeFontButton = document.querySelector(".font-option[data-font='tajawal']");

activeFontButton.classList.add("active");
activeFontButton.setAttribute("aria-checked", "true");


var savedFont = localStorage.getItem("portfolio-font");

if (savedFont) {

    document.body.classList.remove(
        "font-alexandria",
        "font-tajawal",
        "font-cairo"
    );

    document.body.classList.add("font-" + savedFont);


    for (var i = 0; i < fontButtons.length; i++) {

        if (fontButtons[i].getAttribute("data-font") === savedFont) {

            activeFontButton.classList.remove("active");
            activeFontButton.setAttribute("aria-checked", "false");

            activeFontButton = fontButtons[i];

            activeFontButton.classList.add("active");
            activeFontButton.setAttribute("aria-checked", "true");

        }

    }

}


for (let i = 0; i < fontButtons.length; i++) {

    fontButtons[i].addEventListener("click", function () {

        activeFontButton.classList.remove("active");
        activeFontButton.setAttribute("aria-checked", "false");

        activeFontButton = fontButtons[i];

        activeFontButton.classList.add("active");
        activeFontButton.setAttribute("aria-checked", "true");


        var font = fontButtons[i].getAttribute("data-font");


        document.body.classList.remove(
            "font-alexandria",
            "font-tajawal",
            "font-cairo"
        );

        document.body.classList.add("font-" + font);


        localStorage.setItem("portfolio-font", font);

    });

}
// **********************************************

// 7. Colors
var themeColorsGrid = document.getElementById("theme-colors-grid");

var colors = [
    { primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
    { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
    { primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
    { primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" }
];
   
var activeColorButton;

for (var i = 0; i < colors.length; i++) {

    themeColorsGrid.innerHTML += `
        <button
            type="button"
            class="theme-color-option w-12 h-12 mx-auto rounded-full hover:scale-110 transition-all ring-offset-2 ring-offset-white dark:ring-offset-slate-900"
            style="background: linear-gradient(135deg, ${colors[i].primary}, ${colors[i].secondary})"
        ></button>
    `;

}

var colorButtons = document.querySelectorAll(".theme-color-option");

colorButtons[0].classList.add("ring-2", "ring-primary");

activeColorButton = colorButtons[0];

for (let i = 0; i < colorButtons.length; i++) {

    colorButtons[i].addEventListener("click", function () {

        activeColorButton.classList.remove("ring-2", "ring-primary");

        activeColorButton = colorButtons[i];

        activeColorButton.classList.add("ring-2", "ring-primary");


        var primary = colors[i].primary;
        var secondary = colors[i].secondary;
        var accent = colors[i].accent;


        html.style.setProperty("--color-primary", primary);

        html.style.setProperty("--color-secondary",secondary);

        html.style.setProperty("--color-accent",accent);


        localStorage.setItem("portfolio-color",JSON.stringify(colors[i]));

    });

}

var savedColor = localStorage.getItem("portfolio-color");

if (savedColor) {

    var colorObj = JSON.parse(savedColor);


    html.style.setProperty("--color-primary",colorObj.primary);

    html.style.setProperty("--color-secondary",colorObj.secondary);

    html.style.setProperty("--color-accent",colorObj.accent);

    activeColorButton.classList.remove("ring-2", "ring-primary");


    for (var i = 0; i < colors.length; i++) {

        if (colors[i].primary === colorObj.primary) {

            activeColorButton = colorButtons[i];

        }

    }


    activeColorButton.classList.add("ring-2", "ring-primary");

}
// ***************************************************

// 8. Reset Settings
var resetButton = document.getElementById("reset-settings");

resetButton.addEventListener("click", function () {

    localStorage.removeItem("portfolio-font");
    localStorage.removeItem("portfolio-color");


    document.body.classList.remove("font-alexandria", "font-cairo");
    document.body.classList.add("font-tajawal");


    activeFontButton.classList.remove("active");
    activeFontButton = document.querySelector(".font-option[data-font='tajawal']");
    activeFontButton.classList.add("active");


    html.style.removeProperty("--color-primary");
    html.style.removeProperty("--color-secondary");
    html.style.removeProperty("--color-accent");


    activeColorButton.classList.remove("ring-2", "ring-primary");
    activeColorButton = colorButtons[0];
    activeColorButton.classList.add("ring-2", "ring-primary");

});
// **************************************************

// 9. Scroll To Top
var scrollTopButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > window.innerHeight * 0.5) {

        scrollTopButton.classList.remove("opacity-0", "invisible");

    } else {

        scrollTopButton.classList.add("opacity-0", "invisible");

    }

});

scrollTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// ********************************