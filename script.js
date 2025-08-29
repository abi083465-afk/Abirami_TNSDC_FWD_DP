// ===== Smooth Scrolling =====

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {

    link.addEventListener('click', (e) => {

        e.preventDefault();

        const targetId = link.getAttribute('href').substring(1);

        const targetSection = document.getElementById(targetId);

        window.scrollTo({

            top: targetSection.offsetTop - 50,

            behavior: 'smooth'

        });

    });

});

// ===== Animated Skill Bars =====

const skills = document.querySelectorAll('.skills .card');

window.addEventListener('scroll', () => {

    skills.forEach(skill => {

        const skillTop = skill.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (skillTop < windowHeight - 100) {

            skill.style.transform = 'translateY(0)';

            skill.style.opacity = '1';

        }

    });

});

// ===== Modal Popup for Projects =====

const projectCards = document.querySelectorAll('.projects .card');

projectCards.forEach(card => {

    card.addEventListener('click', () => {

        const projectDescription = card.querySelector('p').innerText;

        showModal(projectDescription);

    });

});

function showModal(content) {

    // Create modal elements

    const modal = document.createElement('div');

    modal.classList.add('modal');

    modal.innerHTML = `

        <div class="modal-content">

            <span class="close">&times;</span>

            <p>${content}</p>

        </div>

    `;

    document.body.appendChild(modal);

    // Show modal

    modal.style.display = 'block';

    // Close modal

    modal.querySelector('.close').addEventListener('click', () => {

        modal.remove();

    });

    window.addEventListener('click', (e) => {

        if (e.target === modal) {

            modal.remove();

        }

    });

}

// ===== Dark Mode Toggle =====

const darkModeBtn = document.createElement('button');

darkModeBtn.innerText = 'Toggle Dark Mode';

darkModeBtn.classList.add('dark-mode-btn');

document.body.prepend(darkModeBtn);

darkModeBtn.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

});