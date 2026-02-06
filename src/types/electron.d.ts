export interface IElectronAPI {
    on: (channel: string, listener: (event: any, ...args: any[]) => void) => void;
    off: (channel: string, ...args: any[]) => void;
    send: (channel: string, ...args: any[]) => void;
    invoke: (channel: string, ...args: any[]) => Promise<any>;
    openFile: () => Promise<{ filePath: string; content: string } | null>;
    saveFile: (filePath: string, content: string) => Promise<boolean>;
    saveFileAs: () => Promise<string | null>;
}

declare global {
    interface Window {
        ipcRenderer: IElectronAPI
    }
}
