import React from 'react';
import { useStore } from '../store/useStore';

export const Header: React.FC = () => {
  const { theme, setTheme, reset, generateCSS, saveToHash } = useStore();

  const handleExport = () => {
    const { html, css, js, config, generatedCSS } = useStore.getState();

    const blob = new Blob([
      `<!-- Strato CSS Export -->\n`,
      `<style>\n${generatedCSS}\n${css}\n</style>\n`,
      `${html}\n`,
      `<script>\n${js}\n</script>\n`,
    ], { type: 'text/html' });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'strato-export.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('URL copied to clipboard!');
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">
          <span className="logo">⚡</span> Strato CSS Playground
        </h1>
        <span className="header-subtitle">Utility-first CSS framework</span>
      </div>

      <div className="header-actions">
        <button
          onClick={generateCSS}
          className="btn btn-primary"
          title="Compile CSS (Ctrl+S)"
        >
          ▶ Compile
        </button>

        <button
          onClick={handleExport}
          className="btn btn-secondary"
          title="Export HTML"
        >
          ⬇ Export
        </button>

        <button
          onClick={handleShare}
          className="btn btn-secondary"
          title="Share URL"
        >
          🔗 Share
        </button>

        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="btn btn-icon"
          title="Toggle theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <button
          onClick={reset}
          className="btn btn-icon"
          title="Reset"
        >
          ↺
        </button>
      </div>
    </header>
  );
};
