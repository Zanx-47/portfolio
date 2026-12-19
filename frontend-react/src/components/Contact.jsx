import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    const nome = e.target.elements.nome.value;
    const email = e.target.elements.email.value;
    const mensagem = e.target.elements.mensagem.value;

    setStatus({ message: 'Enviando...', type: 'sending' });

    try {
      const response = await fetch('http://localhost:3000/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, mensagem }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ message: 'Mensagem enviada com sucesso!', type: 'success' });
        e.target.reset();
      } else {
        setStatus({ message: data.error || 'Erro ao enviar mensagem.', type: 'error' });
      }
    } catch (error) {
      setStatus({ message: 'Erro ao conectar com o servidor. Tente novamente.', type: 'error' });
    }
  }

  const colors = {
    sending: '#7dd3fc',
    success: '#4ade80',
    error: '#f87171',
  };

  return (
    <section id="contact" className="container">
      <h2>Contact</h2>
      <div className="contact-wrap">
        <div className="contact-info">
          <p><strong>Email:</strong> <a href="mailto:pedrozancanaro@proton.me">pedrozancanaro@proton.me</a></p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/pedro-henrique-betto-zancanaro-b75231457/" target="_blank" rel="noopener noreferrer">linkedin.com/in/pedro-henrique-betto-zancanaro</a></p>
          <p>Ou preencha o formulário abaixo:</p>
        </div>
        <form id="contactForm" onSubmit={handleSubmit}>
          <input type="text" name="nome" placeholder="Seu nome" required />
          <input type="email" name="email" placeholder="Seu e-mail" required />
          <textarea name="mensagem" placeholder="Sua mensagem" required />
          <button type="submit">Enviar mensagem</button>
          {status && (
            <div id="formStatus" style={{ color: colors[status.type] }}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
