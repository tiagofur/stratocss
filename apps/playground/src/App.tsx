import React, { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { Preview } from './components/Preview';
import { CSSOutput } from './components/CSSOutput';
import { useStore } from './store/useStore';
import './styles/App.css';

const App: React.FC = () => {
  const { html, css, js, config, setHtml, setCss, setJs, setConfig, generateCSS, loadFromHash } = useStore();
  const gridRef = useRef<HTMLDivElement>(null);

  // Load from URL hash on mount
  useEffect(() => {
    loadFromHash();
  }, [loadFromHash]);

  // Auto-generate CSS on mount and after hash load
  useEffect(() => {
    generateCSS();
  }, [generateCSS]);

  // Setup split grid
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let cleanup: (() => void) | null = null;

    // Dynamic import split-grid
    import('split-grid').then((splitGrid) => {
      cleanup = splitGrid.default({
        columnGutters: [{
          track: 1,
          element: document.querySelector('.gutter-col-1'),
        }],
        rowGutters: [{
          track: 1,
          element: document.querySelector('.gutter-row-1'),
        }],
      });
    });

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+S or Cmd+S to compile
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        generateCSS();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [generateCSS]);

  return (
    <div className="app">
      <Header />

      <div className="grid-container" ref={gridRef}>
        {/* Top row: Editors */}
        <div className="grid-area-editors">
          <div className="editors-row">
            {/* HTML Editor */}
            <div className="editor-wrapper">
              <CodeEditor
                value={html}
                onChange={setHtml}
                language="html"
                label="HTML"
              />
            </div>

            <div className="gutter-col-1 gutter" />

            {/* CSS Editor */}
            <div className="editor-wrapper">
              <CodeEditor
                value={css}
                onChange={setCss}
                language="css"
                label="Custom CSS"
              />
            </div>

            <div className="gutter-col-1 gutter" />

            {/* JS Editor */}
            <div className="editor-wrapper">
              <CodeEditor
                value={js}
                onChange={setJs}
                language="js"
                label="JavaScript"
              />
            </div>
          </div>

          <div className="gutter-row-1 gutter" />

          {/* Bottom row: Config and CSS Output */}
          <div className="editors-row editors-row-small">
            {/* Config Editor */}
            <div className="editor-wrapper">
              <CodeEditor
                value={config}
                onChange={setConfig}
                language="config"
                label="Config"
              />
            </div>

            <div className="gutter-col-1 gutter" />

            {/* CSS Output */}
            <CSSOutput />
          </div>
        </div>

        <div className="gutter-col-1 gutter" />

        {/* Preview Panel */}
        <div className="grid-area-preview">
          <Preview />
        </div>
      </div>
    </div>
  );
};

export default App;
