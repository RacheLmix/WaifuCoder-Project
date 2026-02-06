export interface ICommand {
    id: string;
    title: string;
    handler: () => void;
}

export interface IWaifuPlugin {
    id: string;
    name: string;
    activate: (context: IPluginContext) => void;
    deactivate?: () => void;
}

export interface IPluginContext {
    registerCommand: (command: ICommand) => void;
    showInformationMessage: (message: string) => void;
}

export interface IPluginManager {
    registerPlugin: (plugin: IWaifuPlugin) => void;
    getPlugins: () => IWaifuPlugin[];
    executeCommand: (commandId: string) => void;
}
