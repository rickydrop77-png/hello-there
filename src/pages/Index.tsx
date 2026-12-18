import React, { useState } from 'react';
import '../styles/pilates.css';

const studioName = 'Essenza Pilates';
const whatsappNumber = '';

const benefits = [
  { icon: '✧', title: 'Mais flexibilidade', text: 'Explore movimentos que ajudam a desenvolver a mobilidade e a liberdade do seu corpo.' },
  { icon: '◎', title: 'Força e equilíbrio', text: 'Trabalhe a musculatura profunda com exercícios controlados e progressivos.' },
  { icon: '♧', title: 'Consciência corporal', text: 'Desenvolva uma percepção mais atenta da sua postura e dos seus movimentos.' },
  { icon: '☼', title: 'Tempo para você', text: 'Reserve um momento da sua rotina para respirar, se concentrar e cuidar de si.' }
];

const plans = [
  { name: 'Essencial', frequency: '1x', description: 'Para começar no seu ritmo.', items: ['Uma aula por semana', 'Exercícios orientados', 'Progressão individual'] },
  { name: 'Equilíbrio', frequency: '2x', description: 'Para construir uma rotina consistente.', items: ['Duas aulas por semana', 'Exercícios personalizados', 'Acompanhamento da evolução'] },
  { name: 'Movimento', frequency: '3x', description: 'Para quem quer mais frequência.', items: ['Três aulas por semana', 'Treino adaptado aos seus objetivos', 'Acompanhamento da evolução'] }
];

const questions = [
  ['Preciso ter experiência para começar?', 'Não. Você pode começar mesmo sem experiência. Os movimentos são adaptados ao seu nível e aos seus objetivos.'],
  ['Preciso ser flexível para fazer Pilates?', 'Não. A flexibilidade pode ser desenvolvida gradualmente durante a prática.'],
  ['O que devo levar para a primeira aula?', 'Escolha uma roupa confortável que permita movimentos livres, leve uma garrafa de água e confirme com o estúdio se é necessário trazer meias antiderrapantes.'],
  ['Como funciona a aula experimental?', 'Entre em contato para consultar horários, valores e disponibilidade. Aproveite para compartilhar seus objetivos e conhecer a proposta das aulas.'],
  ['Como consultar os valores dos planos?', 'Selecione o plano que combina com a sua rotina e solicite os valores e condições pelo WhatsApp.']
];

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [contactMessage, setContactMessage] = useState('');
  const [copied, setCopied] = useState(false);

  function contact(plan?: string) {
    const message = plan ? `Olá! Gostaria de conhecer os valores e horários do plano ${plan} de Pilates.` : 'Olá! Gostaria de agendar uma aula experimental de Pilates. Quais são os horários e valores disponíveis?';
    const number = whatsappNumber.replace(/\D/g, '');
    if (number.length >= 10 && number.length <= 15) {
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    setCopied(false);
    setContactMessage(message);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(contactMessage);
      setCopied(true);
    } catch {
      const field = document.getElementById('pilates-message') as HTMLTextAreaElement | null;
      field?.focus();
      field?.select();
    }
  }

  return (
    <div className="pilates-page" id="inicio" onKeyDown={event => { if (event.key === 'Escape') { setContactMessage(''); setMenuOpen(false); } }}>
      <header className="pilates-header">
        <div className="pilates-container pilates-nav">
          <a className="pilates-logo" href="#inicio" aria-label={studioName}>
            <svg width="39" height="42" viewBox="0 0 40 44" fill="none" aria-hidden="true"><path d="M20 39C3 30 4 14 20 4C36 14 37 30 20 39ZM20 39C20 23 9 17 2 18C2 31 8 38 20 39ZM20 39C20 23 31 17 38 18C38 31 32 38 20 39ZM20 39V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>essenza<small>STUDIO PILATES</small></span>
          </a>
          <nav id="pilates-links" className={`pilates-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            {['Benefícios', 'O estúdio', 'Planos', 'Dúvidas'].map((label, index) => <a key={label} href={`#${['beneficios', 'estudio', 'planos', 'duvidas'][index]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <button className="pilates-btn pilates-nav-cta" onClick={() => contact()}>Agendar aula <span>↗</span></button>
          <button className="pilates-menu" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="pilates-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
        </div>
      </header>

      <main>
        <section className="pilates-hero pilates-container">
          <div className="pilates-hero-copy">
            <p className="pilates-eyebrow"><span /> MOVIMENTO, SAÚDE E BEM-ESTAR</p>
            <h1>Um corpo mais forte.<br/><em>Uma vida mais leve.</em></h1>
            <p className="pilates-lead">Descubra o prazer de se movimentar com aulas de Pilates que respeitam o seu corpo, os seus objetivos e o seu ritmo.</p>
            <div className="pilates-actions">
              <button className="pilates-btn" onClick={() => contact()}>Quero minha aula experimental <span>↗</span></button>
              <a className="pilates-text-link" href="#planos">Conhecer planos ↓</a>
            </div>
            <p className="pilates-caption">♡ &nbsp; Você não precisa ter experiência para começar.</p>
          </div>
          <div className="pilates-hero-visual">
            <div className="pilates-arch"><img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1100&q=85" alt="Prática de exercícios de alongamento em um estúdio" /></div>
            <div className="pilates-image-note"><span>✳</span><div><strong>Seu momento.</strong><small>Seu movimento.</small></div></div>
            <div className="pilates-orbit" aria-hidden="true" />
          </div>
        </section>

        <div className="pilates-band"><div className="pilates-container"><span>Respire</span><b>✳</b><span>Fortaleça</span><b>✳</b><span>Equilibre</span><b>✳</b><span>Transforme</span></div></div>

        <section className="pilates-container pilates-section" id="beneficios">
          <div className="pilates-heading"><p className="pilates-eyebrow">BENEFÍCIOS DO PILATES</p><h2>O movimento que faz<br/><em>bem para você.</em></h2><p>Pequenas conquistas em cada aula podem fazer diferença na sua rotina.</p></div>
          <div className="pilates-benefits">{benefits.map(item => <article key={item.title}><div className="pilates-icon" aria-hidden="true">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </section>

        <section className="pilates-about" id="estudio">
          <div className="pilates-container pilates-about-grid">
            <div className="pilates-about-image"><img loading="lazy" src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=85" alt="Mulher realizando um exercício de mobilidade no solo" /></div>
            <div><p className="pilates-eyebrow">CONHEÇA A ESSENZA</p><h2>Um espaço para<br/><em>se reconectar.</em></h2><p>Na Essenza, cada movimento tem um propósito. Nossa proposta é tornar o cuidado com o corpo uma parte prazerosa da sua rotina.</p>
              <div className="pilates-modality"><span>01</span><div><h3>Pilates em aparelhos</h3><p>Movimentos guiados com resistência ajustável e diferentes possibilidades de exercício.</p></div></div>
              <div className="pilates-modality"><span>02</span><div><h3>Pilates solo</h3><p>Exercícios no colchonete que trabalham controle, coordenação e consciência corporal.</p></div></div>
              <button className="pilates-btn" onClick={() => contact()}>Quero conhecer o estúdio <span>↗</span></button>
            </div>
          </div>
        </section>

        <section className="pilates-container pilates-section" id="planos">
          <div className="pilates-heading"><p className="pilates-eyebrow">NOSSOS PLANOS</p><h2>Encontre o seu <em>ritmo.</em></h2><p>Escolha a frequência que combina com a sua rotina.</p></div>
          <div className="pilates-plans">{plans.map((plan, index) => <article key={plan.name} className={`pilates-plan ${index === 1 ? 'featured' : ''}`}>
            {index === 1 && <span className="pilates-badge">PLANO EM DESTAQUE</span>}
            <h3>{plan.name}</h3><p>{plan.description}</p><div className="pilates-frequency">{plan.frequency}<small> por semana</small></div>
            <ul>{plan.items.map(item => <li key={item}><span>✓</span>{item}</li>)}</ul>
            <button className="pilates-btn" onClick={() => contact(plan.name)}>Consultar valores <span>↗</span></button>
          </article>)}</div>
        </section>

        <section className="pilates-faq" id="duvidas"><div className="pilates-container pilates-faq-grid">
          <div><p className="pilates-eyebrow">PERGUNTAS FREQUENTES</p><h2>Antes de<br/><em>começar.</em></h2><p>Ainda tem alguma dúvida?</p><button className="pilates-text-link" onClick={() => contact()}>Fale com a gente ↗</button></div>
          <div>{questions.map(([question, answer], index) => <div className="pilates-question" key={question}><button aria-expanded={openQuestion === index} aria-controls={`pilates-answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{question}<span>{openQuestion === index ? '−' : '+'}</span></button><p id={`pilates-answer-${index}`} hidden={openQuestion !== index}>{answer}</p></div>)}</div>
        </div></section>

        <section className="pilates-final"><div className="pilates-container"><div aria-hidden="true" className="pilates-flower">✳</div><p className="pilates-eyebrow">O PRIMEIRO PASSO É SEU</p><h2>Comece a cuidar<br/>de <em>você hoje.</em></h2><p>Agende sua aula experimental e descubra como é se movimentar no seu próprio ritmo.</p><button className="pilates-btn" onClick={() => contact()}>Agendar minha aula experimental <span>↗</span></button></div></section>
      </main>

      <footer className="pilates-footer"><div className="pilates-container"><span>© {new Date().getFullYear()} {studioName}</span><a href="#inicio">Voltar ao topo ↑</a></div></footer>

      {contactMessage && <div className="pilates-overlay" onClick={() => setContactMessage('')}><section className="pilates-dialog" role="dialog" aria-modal="true" aria-labelledby="pilates-dialog-title" onClick={event => event.stopPropagation()}><button autoFocus className="pilates-close" aria-label="Fechar" onClick={() => setContactMessage('')}>×</button><h3 id="pilates-dialog-title">Agende sua aula</h3><p>O WhatsApp do estúdio ainda não foi configurado. Você pode copiar a mensagem para usar quando o contato estiver disponível.</p><textarea id="pilates-message" readOnly value={contactMessage} aria-label="Mensagem de contato"/><button className="pilates-btn" onClick={copyMessage}>{copied ? 'Mensagem copiada ✓' : 'Copiar mensagem'}</button></section></div>}
    </div>
  );
}
