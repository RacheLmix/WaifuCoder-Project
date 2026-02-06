import { ICommand, IPluginContext, IPluginManager, IWaifuPlugin } from "@/types/plugin";

class PluginManager implements IPluginManager {
    private plugins: Map<string, IWaifuPlugin> = new Map();
    private commands: Map<string, ICommand> = new Map();

    constructor() {
        // Initialize with core commands if needed
    }

    registerPlugin(plugin: IWaifuPlugin) {
        if (this.plugins.has(plugin.id)) {
            console.warn(`Plugin ${plugin.id} is already registered.`);
            return;
        }

        const context: IPluginContext = {
            registerCommand: (command: ICommand) => {
                this.commands.set(command.id, command);
                console.log(`Command registered: ${command.id}`);
            },
            showInformationMessage: (message: string) => {
                alert(`[Waifu Info]: ${message}`); // Temporary UI implementation
                // In future, connect to a Toast notification system
            }
        };

        try {
            plugin.activate(context);
            this.plugins.set(plugin.id, plugin);
            console.log(`Plugin activated: ${plugin.name}`);
        } catch (error) {
            console.error(`Failed to activate plugin ${plugin.id}:`, error);
        }
    }

    getPlugins(): IWaifuPlugin[] {
        return Array.from(this.plugins.values());
    }

    executeCommand(commandId: string) {
        const command = this.commands.get(commandId);
        if (command) {
            command.handler();
        } else {
            console.warn(`Command not found: ${commandId}`);
        }
    }

    getCommand(commandId: string): ICommand | undefined {
        return this.commands.get(commandId);
    }
}

export const pluginManager = new PluginManager();
