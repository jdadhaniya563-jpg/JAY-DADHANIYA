document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("nav-links");
    const menuToggle = document.getElementById("menu-toggle");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    const savedTheme = localStorage.getItem("mokka-theme");
    if (savedTheme === "dark") {
        document.documentElement.dataset.theme = "dark";
    }

    const themeToggle = document.querySelector("[data-theme-toggle]");
    if (themeToggle) {
        const updateThemeButton = () => {
            const isDark = document.documentElement.dataset.theme === "dark";
            themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
            themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        };
        updateThemeButton();
        themeToggle.addEventListener("click", () => {
            const isDark = document.documentElement.dataset.theme === "dark";
            document.documentElement.dataset.theme = isDark ? "light" : "dark";
            localStorage.setItem("mokka-theme", isDark ? "light" : "dark");
            updateThemeButton();
        });
    }

    const searchButton = document.querySelector("[data-search-toggle]");
    if (searchButton) {
        const dialog = document.createElement("div");
        dialog.className = "search-dialog";
        dialog.innerHTML = `
            <div class="search-dialog-panel" role="dialog" aria-modal="true" aria-label="Search menu">
                <div class="search-dialog-header">
                    <h2>Search the menu</h2>
                    <button class="search-close" type="button" aria-label="Close search">&times;</button>
                </div>
                <form class="search-form">
                    <input type="search" placeholder="Try espresso, croissant, toast..." aria-label="Search menu">
                    <button class="btn btn-gold" type="submit">Search</button>
                </form>
            </div>`;
        document.body.appendChild(dialog);

        const closeSearch = () => {
            dialog.classList.remove("is-open");
            searchButton.setAttribute("aria-expanded", "false");
        };

        searchButton.addEventListener("click", () => {
            dialog.classList.add("is-open");
            searchButton.setAttribute("aria-expanded", "true");
            dialog.querySelector("input").focus();
        });
        dialog.querySelector(".search-close").addEventListener("click", closeSearch);
        dialog.addEventListener("click", event => {
            if (event.target === dialog) closeSearch();
        });
        dialog.querySelector(".search-form").addEventListener("submit", event => {
            event.preventDefault();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeSearch();
        });
    }

    document.querySelectorAll(".toggle-password").forEach(button => {
        button.addEventListener("click", () => {
            const input = document.getElementById(button.dataset.target);
            if (!input) return;
            const show = input.type === "password";
            input.type = show ? "text" : "password";
            button.textContent = show ? "Hide" : "Show";
        });
    });

    document.querySelectorAll("[data-category]").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll("[data-category]").forEach(item => item.classList.remove("is-active"));
            button.classList.add("is-active");
            const category = button.dataset.category;
            document.querySelectorAll("[data-section]").forEach(section => {
                section.hidden = category !== "all" && section.dataset.section !== category;
            });
            if (category !== "all") {
                document.querySelector(`[data-section="${category}"]`)?.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", event => {
            event.preventDefault();
            let valid = true;
            const fields = [
                ["first-name", "first-name-error", "Please enter your first name."],
                ["last-name", "last-name-error", "Please enter your last name."],
                ["register-email", "register-email-error", "Please enter a valid email address."],
                ["register-password", "register-password-error", "Password must be at least 8 characters."]
            ];
            fields.forEach(([inputId, errorId, message]) => {
                const input = document.getElementById(inputId);
                const error = document.getElementById(errorId);
                const fieldValid = inputId === "register-password" ? input.value.length >= 8 : input.value.trim() !== "";
                if (inputId === "register-email" && fieldValid) {
                    if (!input.validity.valid) valid = false;
                }
                error.textContent = fieldValid && (inputId !== "register-email" || input.validity.valid) ? "" : message;
                if (!(fieldValid && (inputId !== "register-email" || input.validity.valid))) valid = false;
            });
            const terms = document.getElementById("terms-checkbox");
            const termsError = document.getElementById("terms-error");
            termsError.textContent = terms.checked ? "" : "Please accept the terms.";
            if (!terms.checked) valid = false;
            if (valid) {
                alert("Your Mokka Crumb account has been created!");
                registerForm.reset();
            }
        });
    }

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", event => {
            event.preventDefault();
            const email = document.getElementById("login-email");
            const password = document.getElementById("login-password");
            document.getElementById("login-email-error").textContent = email.validity.valid ? "" : "Enter a valid email address.";
            document.getElementById("login-password-error").textContent = password.value ? "" : "Enter your password.";
            if (email.validity.valid && password.value) alert("Welcome back to Mokka Crumb!");
        });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            if (contactForm.checkValidity()) {
                alert("Thank you! Your message has been sent.");
                contactForm.reset();
            } else {
                contactForm.reportValidity();
            }
        });
    }
});