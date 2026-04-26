import { interviewExperiences, categories } from './data.js';

// --- Authentication Logic ---
class AuthManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('intervyou_users')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('intervyou_session')) || null;
    }

    signup(name, email, password) {
        if (this.users.find(u => u.email === email)) {
            alert("User already exists!");
            return false;
        }
        const newUser = { name, email, password };
        this.users.push(newUser);
        localStorage.setItem('intervyou_users', JSON.stringify(this.users));
        this.login(email, password);
        return true;
    }

    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            localStorage.setItem('intervyou_session', JSON.stringify(user));
            return true;
        }
        alert("Invalid credentials!");
        return false;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('intervyou_session');
    }

    isLoggedIn() {
        return !!this.currentUser;
    }
}

const auth = new AuthManager();

// --- Application Logic ---
let experiences = [...interviewExperiences];
let activeCompanyFilter = 'all';
let activeCategoryFilter = null;

// DOM Elements
const experienceList = document.getElementById('experienceList');
const companyFilters = document.getElementById('companyFilters');
const categoryFilters = document.getElementById('categoryFilters');
const searchInput = document.getElementById('searchInput');
const formModal = document.getElementById('formModal');
const openFormBtn = document.getElementById('openFormBtn');
const closeFormBtn = document.getElementById('closeFormBtn');
const experienceForm = document.getElementById('experienceForm');

// Auth DOM Elements
const authButtons = document.getElementById('authButtons');
const userProfile = document.getElementById('userProfile');
const userNameDisplay = document.getElementById('userNameDisplay');
const logoutBtn = document.getElementById('logoutBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const openLoginBtn = document.getElementById('openLoginBtn');
const openSignupBtn = document.getElementById('openSignupBtn');

// Initialization
function init() {
    updateAuthState();
    renderExperiences();
    renderFilters();
    setupEventListeners();
}

// UI State Updates
function updateAuthState() {
    if (auth.isLoggedIn()) {
        authButtons.style.display = 'none';
        userProfile.style.display = 'flex';
        userNameDisplay.textContent = `Hi, ${auth.currentUser.name}`;
    } else {
        authButtons.style.display = 'flex';
        userProfile.style.display = 'none';
    }
}

// Rendering Logic
function renderExperiences() {
    const filtered = experiences.filter(exp => {
        const matchesSearch = exp.company.toLowerCase().includes(searchInput.value.toLowerCase()) || 
                             exp.role.toLowerCase().includes(searchInput.value.toLowerCase());
        const matchesCompany = activeCompanyFilter === 'all' || exp.company === activeCompanyFilter;
        const matchesCategory = !activeCategoryFilter || exp.questions.some(q => q.category === activeCategoryFilter);
        
        return matchesSearch && matchesCompany && matchesCategory;
    });

    experienceList.innerHTML = filtered.length > 0 
        ? filtered.map(exp => createExperienceCard(exp)).join('')
        : `<div class="glass" style="padding: 3rem; text-align: center; color: var(--text-muted);">No experiences found matching your criteria.</div>`;
}

function createExperienceCard(exp) {
    return `
        <article class="exp-card glass animate-fade">
            <div class="exp-header">
                <div class="company-info">
                    <h2>${exp.company}</h2>
                    <span class="role-badge">${exp.role}</span>
                </div>
                <span class="date-tag">${exp.date}</span>
            </div>
            
            <div class="strategy-box">
                <h4>Preparation Strategy</h4>
                <p>${exp.strategy}</p>
            </div>

            <div class="questions-section">
                <h3 class="questions-title">Interview Questions</h3>
                ${exp.questions.map(q => `
                    <div class="question-item">
                        <p class="q-text">${q.text}</p>
                        <span class="q-category">${q.category}</span>
                        <p style="font-size: 0.9rem; margin-bottom: 0.5rem;">${q.explanation}</p>
                        <div class="contributions">
                            ${q.contributions.map(c => `<div class="contribution">${c}</div>`).join('')}
                            <button class="btn-primary" style="padding: 0.2rem 0.6rem; font-size: 0.7rem; background: var(--bg-card); margin-top: 0.5rem;" onclick="simulateContribution(${exp.id}, ${q.id})">+ Add Explanation</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </article>
    `;
}

function renderFilters() {
    const companies = ['all', ...new Set(experiences.map(exp => exp.company))];
    companyFilters.innerHTML = companies.map(c => `
        <span class="category-tag ${activeCompanyFilter === c ? 'active' : ''}" data-company="${c}">
            ${c === 'all' ? 'All Companies' : c}
        </span>
    `).join('');

    categoryFilters.innerHTML = categories.map(cat => `
        <span class="category-tag ${activeCategoryFilter === cat ? 'active' : ''}" data-category="${cat}">
            ${cat}
        </span>
    `).join('');
}

// Events
function setupEventListeners() {
    searchInput.addEventListener('input', () => renderExperiences());

    // Filter events
    companyFilters.addEventListener('click', (e) => {
        if (e.target.dataset.company) {
            activeCompanyFilter = e.target.dataset.company;
            renderFilters();
            renderExperiences();
        }
    });

    categoryFilters.addEventListener('click', (e) => {
        if (e.target.dataset.category) {
            activeCategoryFilter = activeCategoryFilter === e.target.dataset.category ? null : e.target.dataset.category;
            renderFilters();
            renderExperiences();
        }
    });

    // Modal events
    openFormBtn.addEventListener('click', () => {
        if (!auth.isLoggedIn()) {
            alert("Please login to share your experience!");
            loginModal.style.display = 'flex';
        } else {
            formModal.style.display = 'flex';
        }
    });

    // Close modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
            formModal.style.display = 'none';
        });
    });

    closeFormBtn.addEventListener('click', () => formModal.style.display = 'none');

    // Auth actions
    openLoginBtn.addEventListener('click', () => loginModal.style.display = 'flex');
    openSignupBtn.addEventListener('click', () => signupModal.style.display = 'flex');
    logoutBtn.addEventListener('click', () => {
        auth.logout();
        updateAuthState();
        renderExperiences();
    });

    // Forms
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        if (auth.signup(name, email, password)) {
            signupModal.style.display = 'none';
            updateAuthState();
        }
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        if (auth.login(email, password)) {
            loginModal.style.display = 'none';
            updateAuthState();
        }
    });

    experienceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newExp = {
            id: Date.now(),
            company: document.getElementById('formCompany').value,
            role: document.getElementById('formRole').value,
            strategy: document.getElementById('formStrategy').value,
            date: new Date().toISOString().split('T')[0],
            questions: []
        };
        experiences.unshift(newExp);
        renderExperiences();
        renderFilters();
        formModal.style.display = 'none';
        experienceForm.reset();
    });
}

// Global scope simulation helper
window.simulateContribution = (expId, qId) => {
    if (!auth.isLoggedIn()) {
        alert("Please login to contribute!");
        loginModal.style.display = 'flex';
        return;
    }
    const exp = experiences.find(e => e.id === expId);
    const q = exp.questions.find(qu => qu.id === qId);
    const answer = prompt("Enter your explanation or contribution:");
    if (answer) {
        q.contributions.push(answer);
        renderExperiences();
    }
};

init();
