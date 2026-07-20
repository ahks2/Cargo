import Logo from './components/cargo logo/logo';
import Hero_section from './components/hero section/hero section';
import './App.css';

function App() {
  return (
    <div className="App">
      <Logo />
      {/* <Hero_section /> */}
      <div style={{background:"white", height:1000,}}></div>
      
      <div style={{background:"black", height:1000,}}></div>
    </div>
  );
}

export default App;
