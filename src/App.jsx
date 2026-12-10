import Navbar from './components/Navbar'; import Hero from './components/Hero'; import { Projects, DeepDives, Skills, About, Contact, Footer } from './components/Sections';
export default function App() { return <><a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">Skip to projects</a>
  <Navbar /><main><Hero /><Projects /><DeepDives /><Skills /><About /><Contact /></main><Footer /></>; }
