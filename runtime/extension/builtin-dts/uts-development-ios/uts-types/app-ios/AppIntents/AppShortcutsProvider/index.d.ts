import * as AppIntents from 'AppIntents';

export interface AppShortcutsProvider{
}

export namespace AppShortcutsProvider{
    export var appShortcuts: AppIntents.AppShortcut[]
    export var shortcutTileColor: AppIntents.ShortcutTileColor
    export var shortcutTileColor: AppIntents.ShortcutTileColor
    export function updateAppShortcutParameters<AppShortcutsProvider>(): void;
}