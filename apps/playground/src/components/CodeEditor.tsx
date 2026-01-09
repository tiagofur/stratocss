import React, { useEffect, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { useStore } from '../store/useStore';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: 'html' | 'css' | 'js' | 'config';
  label: string;
}

const languageExtensions = {
  html: [html()],
  css: [css()],
  js: [javascript()],
  config: [javascript({ typescript: true })],
};

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language,
  label,
}) => {
  const { theme } = useStore();
  const editorRef = useRef<HTMLDivElement>(null);

  // Auto-save to hash on change
  useEffect(() => {
    const timer = setTimeout(() => {
      useStore.getState().saveToHash();
    }, 500);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="editor-panel" ref={editorRef}>
      <div className="editor-header">
        <span className="editor-label">{label}</span>
      </div>
      <CodeMirror
        value={value}
        height="100%"
        extensions={languageExtensions[language]}
        theme={theme === 'dark' ? oneDark : undefined}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightSpecialChars: true,
          foldGutter: true,
          drawSelection: true,
          dropCursor: true,
          allowMultipleSelections: true,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          rectangularSelection: true,
          crosshairCursor: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
          closeBracketsKeymap: true,
          searchKeymap: true,
          foldKeymap: true,
          completionKeymap: true,
          lintKeymap: true,
        }}
        className="codemirror-editor"
      />
    </div>
  );
};
