import Header from './components/Header';
import Post from './components/Post';
import { useState, createContext } from 'react';

//create Context
export const ThemeContext = createContext();

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const value = {
    isDarkMode,
    setIsDarkMode
  }

  return (
    <ThemeContext.Provider value={value}>
      <Header />
      <Post />
    </ThemeContext.Provider>
  );
}

export default App;
