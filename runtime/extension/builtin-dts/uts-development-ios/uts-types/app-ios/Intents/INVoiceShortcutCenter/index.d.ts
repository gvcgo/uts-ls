import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INVoiceShortcutCenter extends ObjectiveC.NSObject{
    static shared: Intents.INVoiceShortcutCenter
    /**
     * @paramLabel completion
     */
    getAllVoiceShortcuts(completion: (param0: [Intents.INVoiceShortcut[], Error])=> void): void;
    allVoiceShortcuts(): Intents.INVoiceShortcut[];
    /**
     * @paramLabel with
     * @paramLabel completion
     */
    getVoiceShortcut(_with: Foundation.UUID, completion: (param0: [Intents.INVoiceShortcut, Error])=> void): void;
    /**
     * @paramLabel with
     */
    getVoiceShortcut(_with: Foundation.UUID): Intents.INVoiceShortcut;
    /**
     * @paramLabel _
     */
    setShortcutSuggestions(param1: Intents.INShortcut[]): void;
}