document.addEventListener("DOMContentLoaded", () => {
    
    // Модальне вікно зв'язку
    const modal = document.getElementById("contact-modal");
    const openBtn = document.getElementById("open-contact-btn");
    const closeBtn = document.querySelector(".close-btn");

    // Відкривати вікно тепер будемо кнопкою, а не таймером
    openBtn.onclick = function() {
        modal.style.display = "block";
    }

    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Відправка форми на ваш бекенд
    const form = document.getElementById("feedback-form");
    if (form) {
        form.addEventListener("submit", async function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert('Message sent successfully!');
                    form.reset();
                    modal.style.display = "none";
                } else {
                    alert('Error: ' + result.error);
                }
            } catch (error) {
                console.error(error);
                alert('Server connection error.');
            }
        });
    }

    // Темна та світла тема
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle");

    function setTheme(themeName) {
        htmlElement.setAttribute("data-theme", themeName);
        themeToggleBtn.textContent = themeName === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }

    // Встановлюємо тему за замовчуванням
    setTheme('light');

    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        if (currentTheme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    });
});