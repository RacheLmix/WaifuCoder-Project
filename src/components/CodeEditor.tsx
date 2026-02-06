import Editor, { OnMount } from '@monaco-editor/react';
import { useRef } from 'react';

interface CodeEditorProps {
    initialValue?: string;
    language?: string;
    onChange?: (value: string | undefined) => void;
    theme?: string;
}

const CodeEditor = ({ initialValue = '// Start coding...', language = 'javascript', onChange, theme = 'vs-dark' }: CodeEditorProps) => {
    const editorRef = useRef(null);

    const handleEditorDidMount: OnMount = (editor, monaco) => {
        // @ts-ignore
        editorRef.current = editor;

        // Define Waifu Theme
        monaco.editor.defineTheme('waifu-theme', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
                { token: 'keyword', foreground: 'ff79c6' }, // Pink keywords
                { token: 'string', foreground: 'f1fa8c' }, // Yellow strings
                { token: 'identifier', foreground: '8be9fd' }, // Cyan
                { token: 'type.identifier', foreground: '8be9fd' },
                { token: 'delimiter', foreground: 'f8f8f2' },
            ],
            colors: {
                'editor.background': '#09090b', // Matches --background
                'editor.foreground': '#f8f8f2',
                'editorCursor.foreground': '#ff79c6',
                'editor.lineHighlightBackground': '#44475a50',
                'editorLineNumber.foreground': '#6272a4',
                'editor.selectionBackground': '#ff79c650',
                'editor.inactiveSelectionBackground': '#ff79c620',
            },
        });

        monaco.editor.setTheme(theme === 'waifu-theme' ? 'waifu-theme' : theme);
    };

    return (
        <div className="w-full h-full">
            <Editor
                height="100%"
                defaultLanguage={language}
                defaultValue={initialValue}
                theme={theme}
                onMount={handleEditorDidMount}
                onChange={onChange}
                options={{
                    minimap: { enabled: true },
                    fontSize: 14,
                    wordWrap: 'on',
                    automaticLayout: true,
                    scrollBeyondLastLine: false,
                }}
            />
        </div>
    );
};

export default CodeEditor;
