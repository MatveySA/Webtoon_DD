import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowUpRight, ChevronDown, Clock3, Instagram, Menu, X } from 'lucide-react';
import content from '../data/site-content.json';
import './styles.css';

function Logo({ onClick }) {
  return <button className="logo" onClick={onClick} aria-label="На главную"><span className="logo-mark">/</span><span>DD<span className="logo-dot">.</span></span></button>;
}

function Header({ reading, onHome }) {
  const [open, setOpen] = useState(false);
  return <header className={`site-header ${reading ? 'reading-header' : ''}`}>
    <Logo onClick={onHome} />
    <nav className={open ? 'nav-open' : ''}>
      {reading && <button onClick={onHome}>О проекте</button>}
      <a href="#team" onClick={() => setOpen(false)}>Команда</a>
      <a href="#about" onClick={() => setOpen(false)}>О вебтуне</a>
    </nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Меню">{open ? <X size={21}/> : <Menu size={21}/>}</button>
  </header>;
}

function Landing({ onRead }) {
  return <div className="landing">
    <Header onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    <main>
      <section className="hero" id="about">
        <div className="hero-copy">
          <p className="kicker"><span className="kicker-line" />{content.project.eyebrow}</p>
          <h1>{content.project.title}</h1>
          <p className="hero-description">{content.project.description}</p>
          <div className="hero-actions"><button className="primary-button" onClick={onRead}>Читать главу <ArrowUpRight size={18}/></button><span className="scroll-hint"><ArrowDown size={15}/> Листай вниз</span></div>
        </div>
        <div className="hero-art" aria-label="Обложка вебтуна"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-glow"/><span className="art-caption">01<br/><small>the thread</small></span></div>
      </section>
      <section className="chapter-section">
        <div className="section-heading"><div><p className="eyebrow">Последний релиз</p><h2>{content.project.chapter}</h2></div><span className="status"><i/> {content.project.status}</span></div>
        <button className="chapter-card" onClick={onRead}><span className="chapter-number">01</span><span className="chapter-info"><strong>{content.project.chapterTitle}</strong><small><Clock3 size={14}/> {content.project.readingTime}</small></span><span className="card-arrow"><ArrowUpRight size={22}/></span></button>
      </section>
      <section className="team-section" id="team"><div className="section-heading"><div><p className="eyebrow">За страницами</p><h2>Команда</h2></div><p className="team-note">Люди, которые соединяют<br/>точки в одну историю.</p></div><div className="team-grid">{content.team.map((person, i) => <article className="person" key={person.name}><div className={`avatar avatar-${i}`}>{person.name.split(' ').map(x => x[0]).join('')}</div><div><h3>{person.name}</h3><p>{person.role}</p><a href={person.link} target="_blank" rel="noreferrer"><Instagram size={14}/> {person.contact}</a></div></article>)}</div></section>
    </main>
    <footer><Logo onClick={() => window.scrollTo({top:0, behavior:'smooth'})}/><span>© 2024 DD studio</span></footer>
  </div>;
}

function Reader({ onHome }) {
  const [showInfo, setShowInfo] = useState(true);
  return <div className="reader"><Header reading onHome={onHome}/><main className="reader-main"><div className="reader-toolbar"><button onClick={onHome}><ArrowLeft size={16}/> Вернуться к проекту</button><span>{content.project.chapter} <b>·</b> {content.project.chapterTitle}</span><button className="reader-info" onClick={() => setShowInfo(!showInfo)}>{showInfo ? 'Скрыть' : 'О главе'} <ChevronDown size={16}/></button></div>{showInfo && <div className="reader-intro"><p className="eyebrow">{content.project.title}</p><h1>{content.project.chapter}</h1><p>{content.project.chapterTitle}</p></div>}<div className="comic-strip">{content.panels.map((panel, index) => <div className={`comic-panel panel-${panel.tone}`} key={panel.label}><span>{panel.label}</span>{index === 0 && <div className="panel-copy">{panel.text}<em>↓</em></div>}{index > 0 && index < 6 && <p>{panel.text}</p>}{index === 6 && <strong>{panel.text}</strong>}</div>)}</div><div className="reader-end"><p>Конец главы</p><button className="primary-button" onClick={onHome}>Вернуться к проекту <ArrowUpRight size={18}/></button></div></main></div>;
}

function App() { const [reading, setReading] = useState(false); return reading ? <Reader onHome={() => setReading(false)} /> : <Landing onRead={() => setReading(true)} />; }
createRoot(document.getElementById('root')).render(<App />);
