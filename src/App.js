import React from 'react';
import Hero from './Components/Hero';
import About from './Components/About';
import Project from './Components/Project';
import Contact from './Components/Contact';
import Certifications from './Components/Certifications'; 
import Footer from './Components/Footer';

function App() {
  return (
    <div className="App">
    
      <Hero />
      <About />
      <Project />
      
      <Certifications /> 
      
      <Contact />
      <Footer />
    </div>
  );
}

export default App;