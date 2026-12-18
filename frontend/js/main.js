// Select DOM elements 
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const projectsGrid = document.getElementById('projectsGrid');
const contactForm = document.getElementById('contactForm');

// 1. Open/close mobile menu
menuBtn.addEventListener('click', () => {
  menu.classList.toggle('active');
});

//2. Projects list 
const projects = [
    {
        name: 'Studies API',
        description: 'REST API with Node.js, Express, and Postgres',
    }
];

//3. Render projects on the page
function renderProjects() {
    projectsGrid.innerHTML = '';
    projects.forEach(p => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <a href="${p.link}" class="btn" style="display:incline-block; margin-top:1rem;">View project</a>
            `;
            projectsGrid.appendChild(card);  
    });
}

// 4. Contact form submission (sends to the API)
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const nome = formData.get('nome');
  const email = formData.get('email');
  const mensagem = formData.get('mensagem');

  const status = document.getElementById('formStatus');
  status.textContent = 'Enviando...';
  status.style.color = '#7dd3fc';

  try {
    const response = await fetch('http://localhost:3000/api/contato', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, mensagem })
    });

    const data = await response.json();

    if (response.ok) {
      status.textContent = 'Mensagem enviada com sucesso!';
      status.style.color = '#4ade80';
      contactForm.reset();
    } else {
      status.textContent = data.error || 'Erro ao enviar mensagem.';
      status.style.color = '#f87171';
    }
  } catch (error) {
    status.textContent = 'Erro ao conectar com o servidor. Tente novamente.';
    status.style.color = '#f87171';
  }
});

// Initialize
renderProjects();