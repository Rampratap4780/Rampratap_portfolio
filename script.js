const listA = document.querySelectorAll('a');
let active = 'intro';
let zIndex = 2;

listA.forEach(b => {
    b.addEventListener('click', function (event) {
        const valueTab = b.dataset.tab;
        
        if (valueTab && valueTab !== active) {
            // Deactivate the currently active tab
            const currentActiveTab = document.getElementById(active);
            currentActiveTab.classList.remove('active');
            
            // Activate the new tab
            const tabActive = document.getElementById(valueTab);
            zIndex++;
            tabActive.style.zIndex = zIndex;
            active = valueTab;

            tabActive.style.setProperty('--x', event.clientX + 'px');
            tabActive.style.setProperty('--y', event.clientY + 'px');
            
            tabActive.classList.add('active');
        }
    });
});





const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");
const overlay  = document.getElementById("overlay");

/* toggle menu */
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    overlay.classList.toggle("show");
    menuIcon.innerHTML = navLinks.classList.contains("show") ? "✖" : "☰";
});

/* auto close on nav click */
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        overlay.classList.remove("show");
        menuIcon.innerHTML = "☰";
    });
});

/* close on outside click */
overlay.addEventListener("click", () => {
    navLinks.classList.remove("show");
    overlay.classList.remove("show");
    menuIcon.innerHTML = "☰";
});








