import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Resources from './pages/Resources';


export default function App() {
return (
<Routes>
<Route element={<Layout />}>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/team" element={<Team />} />
<Route path="/services" element={<Services />} />
<Route path="/resources" element={<Resources />} />
<Route path="/contact" element={<Contact />} />
</Route>
</Routes>
);
}