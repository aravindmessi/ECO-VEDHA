import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import DropdownMenu from './DropdownMenu';
import { ChevronDown, Globe } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const servicesItems = [
    'Climate advisory',
    'Carbon strategy',
    'Sustainability reporting',
    'Climate investments'
  ];

  const workItems = [
    'Case studies',
    'Impact projects',
    'Global partnerships'
  ];

  return (
    <nav className={`navbar-container ${isScrolled ? 'scrolled' : ''} ${activeDropdown ? 'hovered' : ''}`}>
      <div className="navbar-inner">
        <div className="navbar-top-row">
          <div className="navbar-logo">
            <a href="/">ECO-VEDHA</a>
          </div>

          <ul className="navbar-links">
            <li><a href="#about" className="nav-item">About</a></li>
            
            <li 
              className="nav-item-with-dropdown"
              onMouseEnter={() => setActiveDropdown('services')}
            >
              <span className="nav-item">
                Services <ChevronDown size={14} />
              </span>
            </li>

            <li 
              className="nav-item-with-dropdown"
              onMouseEnter={() => setActiveDropdown('work')}
            >
              <span className="nav-item">
                Our Work <ChevronDown size={14} />
              </span>
            </li>

            <li><a href="#contact" className="nav-item">Contact</a></li>
          </ul>

          <div className="navbar-right">
            <div className="language-selector">
              <Globe size={18} />
              <span>EN</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        <DropdownMenu 
          items={activeDropdown === 'services' ? servicesItems : workItems} 
          isOpen={!!activeDropdown} 
          onMouseLeave={() => setActiveDropdown(null)}
        />
      </div>
    </nav>
  );
};

export default Navbar;
