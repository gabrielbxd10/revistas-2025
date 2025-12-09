document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Upsell Modal Logic
    const modal = document.getElementById("upsellModal");
    const btnBasic = document.getElementById("btn-basic-offer");
    const span = document.getElementsByClassName("close-modal")[0];
    const btnSecondary = document.querySelector(".modal-btn-secondary");

    if (btnBasic) {
        btnBasic.addEventListener("click", (e) => {
            e.preventDefault();
            console.log("Basic offer clicked, opening modal");
            if (modal) {
                modal.style.display = "block";
            }
        });
    }

    if (span) {
        span.onclick = function () {
            modal.style.display = "none";
        }
    }

    if (btnSecondary) {
        btnSecondary.onclick = function (e) {
            e.preventDefault();
            // Here you would redirect to the Basic Offer checkout
            // For now, we just close the modal or redirect to the original link if it was set
            window.location.href = btnBasic.getAttribute("data-href");
        }
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});

// Dynamic Sales Notification
const names = ["Maria", "Ana", "Julia", "Fernanda", "Larissa", "Camila", "Amanda", "Bruna", "Jessica", "Leticia", "Beatriz", "Mariana", "Gabriela", "Luana", "Rafaela"];
const cities = ["São Paulo, SP", "Rio de Janeiro, RJ", "Belo Horizonte, MG", "Salvador, BA", "Fortaleza, CE", "Curitiba, PR", "Manaus, AM", "Recife, PE", "Porto Alegre, RS", "Brasília, DF", "Goiânia, GO", "Belém, PA", "Campinas, SP", "São Luís, MA", "Maceió, AL"];

function showNotification() {
    const name = names[Math.floor(Math.random() * names.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];

    const notification = document.createElement("div");
    notification.className = "sales-notification fade-in-up";
    notification.innerHTML = `
        <div class="notification-content">
            <img src="https://ui-avatars.com/api/?name=${name}&background=random&rounded=true" alt="${name}" class="notification-avatar">
            <div class="notification-text">
                <span class="notification-name">${name}</span>
                <span class="notification-action">comprou a Oferta Completa!</span>
                <span class="notification-location">${city}</span>
            </div>
        </div>
    `;

    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove("fade-in-up");
        notification.classList.add("fade-out-down");
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Start notifications loop
setInterval(showNotification, 20000);
// Show first one after 5 seconds
setTimeout(showNotification, 5000);
