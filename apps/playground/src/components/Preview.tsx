import React, { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';

export const Preview: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { html, css, js, generatedCSS, theme } = useStore();

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const document = iframe.contentDocument;
    if (!document) return;

    // Combine all content
    const fullHTML = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            ${generatedCSS}
            ${css}
          </style>
        </head>
        <body class="${theme === 'dark' ? 'dark' : ''}">
          ${html}
          <script>
            try {
              ${js}
            } catch (error) {
              console.error('Runtime error:', error);
            }
          </script>
        </body>
      </html>
    `;

    document.open();
    document.write(fullHTML);
    document.close();
  }, [html, css, js, generatedCSS, theme]);

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <span className="preview-label">Live Preview</span>
      </div>
      <iframe
        ref={iframeRef}
        title="Preview"
        sandbox="allow-scripts"
        className="preview-iframe"
      />
    </div>
  );
};
