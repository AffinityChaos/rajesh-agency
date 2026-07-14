document.addEventListener('DOMContentLoaded', () => {
    // floating icon scroll starts here
    const fixedIcon = document.getElementById('fixed-icon');

    function toggleIcon() {
        if (window.scrollY > 200) {
            fixedIcon.classList.remove('opacity-0', 'pointer-events-none');
            fixedIcon.classList.add('opacity-100');
        } else {
            fixedIcon.classList.add('opacity-0', 'pointer-events-none');
            fixedIcon.classList.remove('opacity-100');
        }
    }

    toggleIcon(); 

    
    window.addEventListener('scroll', toggleIcon);

    


    // Modal Pop-up Logic

    const overlay = document.querySelector(".form-container");
    const popupTrigger = document.getElementById("pop-up");
    const popUpForm = document.getElementById("pop-up-form");
    const nameInput = document.getElementById("name");
    const closeBtn = document.getElementById("closeBtn");
    function toggleModal(open) {
        if (open) {
            overlay.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        } else {
            overlay.classList.add("hidden");
            document.body.style.overflow = "auto";
        }
    }

    setTimeout(function () {
        // if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        //     return;
        // }
        if (overlay.classList.contains("hidden")) {
            toggleModal(true);
        }
    }, 3000);
    popupTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        const isHidden = overlay.classList.contains("hidden");
        toggleModal(isHidden);
    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            toggleModal(false);
        }
    });
    closeBtn.addEventListener('click', () => {
        toggleModal(false);
    });
    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains("hidden") && e.key === 'Escape') {
            toggleModal(false);
            popupTrigger.focus();
        }
    });



})

// form validation logic
document.getElementById("contactForm").addEventListener("submit", function (e) {
    let errors = [];

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Name validation
    if (name.length < 3) {
        errors.push("Name must be at least 3 characters.");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errors.push("Please enter a valid email.");
    }

    // Phone number validation (10 digits)
    if (phone.length !== 10) {
        errors.push("Mobile number must be exactly 10 digits.");
    }

    // Subject
    if (subject.length < 3) {
        errors.push("Subject must be at least 3 characters.");
    }

    // Message
    if (message.length < 5) {
        errors.push("Message must be at least 5 characters.");
    }

    // Display errors
    if (errors.length > 0) {
        e.preventDefault();
        document.getElementById("errorMsg").innerHTML = errors.join("<br>");
    }
});
