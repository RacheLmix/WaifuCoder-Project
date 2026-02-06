import { FileCode, Settings, Folder, Command } from 'lucide-react'
import CodeEditor from './components/CodeEditor'
import TitleBar from './components/TitleBar'
import React, { useEffect } from 'react'
import { pluginManager } from './services/PluginManager'
import { CorePlugin } from './plugins/CorePlugin'

function App() {
    const [code, setCode] = React.useState('// Start coding...')
    const [fileName, setFileName] = React.useState('Welcome.tsx')
    const [isDirty, setIsDirty] = React.useState(false)

    useEffect(() => {
        // Initialize Plugins
        pluginManager.registerPlugin(CorePlugin);

        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                handleSave();
            }
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [code, fileName]); // Re-bind listener when code/fileName changes to capture current state


    const handleOpenFile = async () => {
        const result = await window.ipcRenderer.openFile();
        if (result) {
            setCode(result.content);
            setFileName(result.filePath); // Store full path
            setIsDirty(false);
        }
    }

    const handleSave = async () => {
        let targetFile = fileName;
        if (fileName === 'Welcome.tsx' || fileName === 'Untitled.tsx' || !fileName.includes('\\') && !fileName.includes('/')) {
            const newPath = await window.ipcRenderer.saveFileAs();
            if (!newPath) return; // Cancelled
            targetFile = newPath;
            setFileName(newPath);
        }

        const success = await window.ipcRenderer.saveFile(targetFile, code);
        if (success) {
            setIsDirty(false);
            console.log('File saved successfully');
        }
    }

    return (
        <div className="flex flex-col h-screen w-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
            <TitleBar />
            <div className="flex-1 flex overflow-hidden">
                {/* Activity Bar */}
                <div className="w-14 bg-secondary/30 backdrop-blur-sm border-r border-border flex flex-col items-center py-4 space-y-6 z-10">
                    <div className="p-3 text-primary hover:bg-primary/20 rounded-xl cursor-pointer" onClick={handleOpenFile} title="Open File">
                        <Folder size={26} />
                    </div>
                    <div className="p-3 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl cursor-pointer">
                        <FileCode size={26} />
                    </div>
                    <div className="p-3 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl cursor-pointer" title="Command Palette">
                        <Command size={26} onClick={() => pluginManager.executeCommand('waifu.hello')} />
                    </div>
                    <div className="flex-1" />
                    <div className="p-3 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl cursor-pointer">
                        <Settings size={26} />
                    </div>
                </div>

                {/* Side Bar */}
                <div className="w-64 bg-secondary/10 backdrop-blur-md border-r border-border flex flex-col">
                    <div className="h-10 flex items-center px-4 text-xs font-bold uppercase tracking-widest text-muted-foreground bg-secondary/20">
                        Explorer
                    </div>
                    <div className="flex-1 p-4">
                        {!fileName || fileName === 'Welcome.tsx' ? (
                            <div className="text-center mt-10 opacity-70">
                                <div className="text-4xl mb-4">🌸</div>
                                <p className="text-sm font-medium text-muted-foreground">No file open</p>
                                <button
                                    onClick={handleOpenFile}
                                    className="mt-6 px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 shadow-lg shadow-primary/25"
                                >
                                    Open File
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 p-2 rounded hover:bg-primary/10 cursor-pointer text-sm text-foreground/90">
                                <FileCode size={16} className="text-primary" />
                                <span className={isDirty ? "italic text-accent" : ""}>
                                    {fileName.split(/[\\/]/).pop()}
                                    {isDirty && '*'}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Main Editor Area */}
                <div className="flex-1 flex flex-col bg-background/50 relative">
                    {/* Tabs */}
                    {fileName !== 'Welcome.tsx' && (
                        <div className="h-10 bg-secondary/20 flex items-center border-b border-border">
                            <div className="px-4 h-full flex items-center gap-2 bg-background border-r border-border border-t-2 border-t-primary text-sm font-medium text-foreground min-w-[120px]">
                                <span className="text-primary">TSX</span>
                                <div>
                                    {fileName.split(/[\\/]/).pop()}
                                    {isDirty && <span className="ml-1 text-accent">*</span>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Editor Content */}
                    <div className="flex-1 overflow-hidden relative">
                        <CodeEditor
                            language="typescript"
                            theme="waifu-theme"
                            initialValue={code}
                            key={fileName} // Force remount on file switch
                            onChange={(newCode) => {
                                setCode(newCode);
                                setIsDirty(true);
                            }}
                        />
                    </div>

                    {/* Status Bar */}
                    <div className="h-6 bg-primary/90 backdrop-blur text-primary-foreground text-[10px] font-medium flex items-center px-3 justify-between shadow-lg z-20">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                                <span>main{isDirty ? '*' : ''}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span>0 Errors</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span>Ln 1, Col 1</span>
                            <span>UTF-8</span>
                            <span>TypeScript React</span>
                            <span>Prettier</span>
                            <span className="ml-2">❤️ Waifu Coder</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
