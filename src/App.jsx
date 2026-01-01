import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useSearchParams } from 'react-router-dom';
import Header from './components/Header';
import TemplateGallery from './components/TemplateGallery';
import Editor from './components/Editor';
import About from './pages/About';
import { templates } from './data/templates';
import ScrollToTop from './components/ScrollToTop';

// Helper component to handle URL params
const ShareHandler = ({ onLoadShare }) => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const shareData = searchParams.get('share');
    if (shareData) {
      try {
        const decoded = JSON.parse(atob(shareData));
        onLoadShare(decoded);
      } catch (e) {
        console.error("Failed to parse share data", e);
      }
    }
  }, [searchParams, onLoadShare]);

  return null;
};

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleLoadShare = React.useCallback((decoded) => {
    const baseTemplate = templates.find(t => t.id === decoded.id);
    if (baseTemplate) {
      // Create a hydrated template object
      // We essentially override the defaultText for the specific language
      // creating a "custom" template instance
      const hydratedTemplate = {
        ...baseTemplate,
        defaultText: {
          ...baseTemplate.defaultText,
          [decoded.lang]: {
            ...baseTemplate.defaultText[decoded.lang],
            ...decoded.data
          }
        }
      };
      setSelectedTemplate(hydratedTemplate);
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <ShareHandler onLoadShare={handleLoadShare} />
      <div className="min-h-screen pb-20">
        <Header />

        <main className="max-w-7xl mx-auto px-4 md:px-8">
          <Routes>
            <Route path="/" element={
              selectedTemplate ? (
                <Editor
                  template={selectedTemplate}
                  onBack={() => setSelectedTemplate(null)}
                />
              ) : (
                <div id="categories">
                  <div className="text-center mb-12 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md" style={{ fontFamily: 'var(--font-heading)' }}>
                      Find Your Perfect Invitation
                    </h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto font-light">
                      Browse our collection of handcrafted, glass-styled templates.
                    </p>
                  </div>
                  <TemplateGallery
                    templates={templates}
                    onSelect={setSelectedTemplate}
                  />
                </div>
              )
            } />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
