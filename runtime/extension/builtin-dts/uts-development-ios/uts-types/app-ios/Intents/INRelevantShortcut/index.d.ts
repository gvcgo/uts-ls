import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRelevantShortcut extends ObjectiveC.NSObject{
    relevanceProviders: Intents.INRelevanceProvider[]
    watchTemplate: Intents.INDefaultCardTemplate
    widgetKind: Swift.String
    shortcutRole: Intents.INRelevantShortcutRole
    shortcut: Intents.INShortcut
    /**
     * @paramLabel shortcut
     */
    constructor(shortcut: Intents.INShortcut);
    constructor();
}