import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRelevantShortcutStore extends ObjectiveC.NSObject{
    static default: Intents.INRelevantShortcutStore
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setRelevantShortcuts(param1: Intents.INRelevantShortcut[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     */
    setRelevantShortcuts(param1: Intents.INRelevantShortcut[]): void;
}