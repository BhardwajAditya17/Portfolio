// Form Submission Handler
const contactForm = document.getElementById('contact-form');
const status = document.getElementById('form-status');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const btn = document.getElementById('submit-btn');
    const data = new FormData(event.target);

    btn.innerText = 'Sending...';
    btn.disabled = true;

    fetch(event.target.action, {
        method: 'POST',
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            status.innerHTML = "Thanks! Your message has been sent.";
            status.style.color = "#22c55e";
            contactForm.reset();
        } else {
            response.json().then(data => {
                status.innerHTML = data.errors ? data.errors.map(e => e.message).join(", ") : "Oops! Problem submitting form.";
                status.style.color = "#ef4444";
            });
        }
    }).catch(() => {
        status.innerHTML = "Oops! Problem connecting to the server.";
        status.style.color = "#ef4444";
    }).finally(() => {
        btn.innerText = 'Send Message';
        btn.disabled = false;
    });
});

// Navbar Shadow on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    nav.style.boxShadow = window.scrollY > 50 ? '0 5px 20px rgba(0,0,0,0.5)' : 'none';
});

// GitHub API Config
const GITHUB_USERNAME = 'BhardwajAditya17';

async function fetchGitHubProjects() {
    const container = document.getElementById('github-projects');

    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`);
        if (!response.ok) throw new Error('Failed to fetch');

        const repos = await response.json();
        container.innerHTML = '';

        repos.forEach(repo => {
            if (repo.fork || repo.name === GITHUB_USERNAME) return;

            const projectCard = `
                        <div class="project-card">
                            <div class="project-info">
                                <div class="repo-header">
                                    <h3>${repo.name.replace(/-/g, ' ').toUpperCase()}</h3>
                                    <span class="stars"><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
                                </div>
                                <p>${repo.description || 'Check out this project on GitHub.'}</p>
                                <div class="repo-tags">
                                    <span>${repo.language || 'Software'}</span>
                                </div>
                                <a href="${repo.html_url}" target="_blank" class="btn-small">View Repo</a>
                            </div>
                        </div>
                    `;
            container.innerHTML += projectCard;
        });
    } catch (error) {
        container.innerHTML = '<p>Could not load projects. Please try again later.</p>';
    }
}

window.addEventListener('DOMContentLoaded', fetchGitHubProjects);