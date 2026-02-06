import { Menu } from 'lucide-react'

export default function TitleBar() {
    return (
        <div className="h-[30px] flex items-center justify-between bg-secondary/20 titlebar-drag select-none z-50 border-b border-white/5">
            <div className="flex items-center h-full px-3 titlebar-no-drag">
                <Menu size={16} className="text-muted-foreground hover:text-primary cursor-pointer" />
                <div className="ml-3 text-xs font-medium text-muted-foreground flex gap-3">
                    <span className="hover:text-foreground cursor-pointer">File</span>
                    <span className="hover:text-foreground cursor-pointer">Edit</span>
                    <span className="hover:text-foreground cursor-pointer">View</span>
                    <span className="hover:text-foreground cursor-pointer">Go</span>
                    <span className="hover:text-foreground cursor-pointer">Run</span>
                    <span className="hover:text-foreground cursor-pointer">Terminal</span>
                    <span className="hover:text-foreground cursor-pointer">Help</span>
                </div>
            </div>

            <div className="items-center justify-center flex-1 h-full flex pointer-events-none">
                <span className="text-xs text-muted-foreground opacity-70">Waifu Coder</span>
            </div>

            {/* Placeholder for right side to balance layout, actual controls provided by Electron titleBarOverlay */}
            <div className="w-[140px] h-full" />
        </div>
    )
}
