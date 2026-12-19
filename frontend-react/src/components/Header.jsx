import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className="container">
        <h1 className="logo">Pedro Zancanaro</h1>
        <button id="menuBtn" onClick={() => setIsOpen(!isOpen)}>☰</button>
        <ul id="menu" className={isOpen ? 'active' : 'hidden'}>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
