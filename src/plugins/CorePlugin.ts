import { IPluginContext, IWaifuPlugin } from "@/types/plugin";

export const CorePlugin: IWaifuPlugin = {
    id: 'waifu-core',
    name: 'Waifu Core',
    activate: (context: IPluginContext) => {
        context.registerCommand({
            id: 'waifu.hello',
            title: 'Hello Waifu',
            handler: () => {
                context.showInformationMessage('Hello from Waifu Coder Core!');
            }
        });

        context.registerCommand({
            id: 'waifu.toggleTheme',
            title: 'Toggle Theme',
            handler: () => {
                // Logic to toggle theme would go here
                context.showInformationMessage('Theme toggled (mock)!');
            }
        });
    }
};
