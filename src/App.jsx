import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WebDev from './pages/WebDev';
import SEO from './pages/SEO';
import Marketing from './pages/Marketing';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Footer from './components/Footer';
import { Helmet } from 'react-helmet-async';


export default function App() {
  return (
    <>
          <Helmet>
    {/* Favicon */}
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />

    {/* Open Graph */}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Shipped Studio" />
    <meta property="og:image" content="https://shipped-studio.co.uk/og-image.jpg" />
    <meta property="og:image:alt" content="Shipped Studio preview image" />
    <meta property="og:url" content="https://shipped-studio.co.uk" />

    {/* Twitter Card */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@shippedstudio" />
    <meta name="twitter:image" content="https://shipped-studio.co.uk/og-image.jpg" />
  </Helmet>
    <div className="min-h-screen">
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/web-development" element={<WebDev />} />
          <Route path="/seo" element={<SEO />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Privacy />} />

        </Routes>
      </main>
      <Footer />
    </div>
    
    </>

    
  );
}
