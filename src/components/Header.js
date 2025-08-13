import React from 'react'
import { DarkModeIcon, LogoIcon, SunIcon } from './assets/icons'
import { useContext } from 'react';
import { ThemeContext } from '../App';

export default function Header() {
  const { isDarkMode, setIsDarkMode } = useContext(ThemeContext); 

  return (
    <header className="header">
        <div className="container">
            <div className="logo-wrapper">
                <div className="logo">
                    <LogoIcon />
                    <span>JS Snipets</span>
                </div>
                <button className='icon' onClick={() => setIsDarkMode(!isDarkMode)}>
                    { isDarkMode ? <DarkModeIcon /> : <SunIcon /> }
                </button>
            </div>
        </div>
    </header>
  )
}
