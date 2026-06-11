/* ============================================================
   APEXSTUDIO — main.js
   ============================================================ */

/* ---------- 1. NAVBAR STICKY (changement de style au scroll) ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.borderBottomColor = 'rgba(26,143,255,0.5)';
  } else {
    navbar.style.borderBottomColor = 'rgba(26,143,255,0.2)';
  }
});

/* ---------- 2. MENU BURGER (mobile) ---------- */
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Ferme le menu si on clique sur un lien
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ---------- 3. PARTICULES ANIMÉES (hero) ---------- */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');

    // Position aléatoire
    p.style.left = Math.random() * 100 + '%';
    p.style.top  = Math.random() * 100 + '%';

    // Durée et délai aléatoires
    const duration = (Math.random() * 4 + 3).toFixed(1) + 's';
    const delay    = (Math.random() * 5).toFixed(1) + 's';
    p.style.setProperty('--dur', duration);
    p.style.setProperty('--delay', delay);

    // Taille légèrement variable
    const size = Math.random() * 3 + 1;
    p.style.width  = size + 'px';
    p.style.height = size + 'px';

    container.appendChild(p);
  }
}
createParticles();

/* ---------- 4. SCROLL REVEAL (apparition au scroll) ---------- */
const revealElements = document.querySelectorAll(
  '.service-card, .plan-card, .login-card, .section-title, .section-sub'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = entry.target.style.transform
        ? entry.target.style.transform.replace('translateY(30px)', 'translateY(0)')
        : 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

/* ---------- 5. CONNEXION DISCORD OAUTH2 ---------- */
/*
  INSTRUCTIONS POUR ACTIVER LA VRAIE CONNEXION DISCORD :

  ÉTAPE 1 : Crée une application Discord
  ----------------------------------------
  - Va sur : https://discord.com/developers/applications
  - Clique "New Application", nomme-la "ApexStudio"
  - Dans le menu "OAuth2" → "General" :
      * Copie ton CLIENT_ID
      * Dans "Redirects", ajoute : http://localhost:5500/callback.html
        (ou ton vrai domaine si en ligne)

  ÉTAPE 2 : Configure les variables ci-dessous
  ---------------------------------------------
*/

const DISCORD_CLIENT_ID  = '1514720569495523409';   // ← remplace ici
const DISCORD_REDIRECT   = 'http://localhost:5500/callback.html'; // ← remplace ici

// Met à jour le lien de connexion dynamiquement
const loginBtn = document.getElementById('discord-login');
if (loginBtn) {
  loginBtn.href = `https://discord.com/oauth2/authorize`
    + `?client_id=${DISCORD_CLIENT_ID}`
    + `&redirect_uri=${encodeURIComponent(DISCORD_REDIRECT)}`
    + `&response_type=code`
    + `&scope=identify+email`;
}

/*
  ÉTAPE 3 : Crée un fichier callback.html (voir plus bas)
  ÉTAPE 4 : Crée un petit serveur backend (Node.js / PHP) pour
            échanger le "code" contre un token Discord.
*/

/* ---------- 6. AFFICHAGE PROFIL SI DÉJÀ CONNECTÉ ---------- */
// Vérifie si l'utilisateur est déjà connecté (token stocké en localStorage)
const savedUser = localStorage.getItem('apex_user');
if (savedUser) {
  try {
    const user = JSON.parse(savedUser);
    showUserProfile(user);
  } catch (e) {
    localStorage.removeItem('apex_user');
  }
}

function showUserProfile(user) {
  const profileDiv = document.getElementById('user-profile');
  if (!profileDiv) return;

  const avatarURL = user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`
    : `https://cdn.discordapp.com/embed/avatars/0.png`;

  profileDiv.innerHTML = `
    <img src="${avatarURL}" alt="Avatar Discord" />
    <div>
      <div class="username">${user.username}</div>
      <div class="tag">#${user.discriminator || '0000'}</div>
    </div>
  `;
  profileDiv.classList.remove('hidden');

  // Cache le bouton de connexion
  const btn = document.getElementById('discord-login');
  if (btn) btn.style.display = 'none';
}

/* ---------- 7. SMOOTH SCROLL POUR LES LIENS NAVBAR ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});