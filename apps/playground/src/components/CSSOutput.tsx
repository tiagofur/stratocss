import React from 'react';
import { useStore } from '../store/useStore';
import CodeMirror from '@uiw/react-codemirror';
import { css } from '@codemirror/lang-css';
import { oneDark } from '@codemirror/theme-one-dark';

export const CSSOutput: React.FC = () => {
  const { generatedCSS, theme } = useStore();

  return (
    <div className="css-output-panel">
      <div className="css-output-header">
        <span className="css-output-label">Compiled CSS</span>
        <span className="css-output-size">
          {generatedCSS.length} bytes
        </span>
      </div>
      <CodeMirror
        value={generatedCSS}
        height="100%"
        extensions={[css()]}
        theme={theme === 'dark' ? oneDark : undefined}
        editable={false}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          foldGutter: true,
          drawSelection: true,
          dropCursor: true,
          allowMultipleSelections: true,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: false,
          rectangularSelection: true,
          crosshairCursor: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
        }}
        className="codemirror-editor"
      />
    </div>
  );
};
