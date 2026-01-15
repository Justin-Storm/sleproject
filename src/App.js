import Navbar from './components/Navbar';
import Header from './components/Header';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0)
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="App">
      <Navbar scrolled={scrolled} />
      <Header />
    </div>
  );
}

export default App;
