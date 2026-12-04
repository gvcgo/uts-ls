import * as Intents from 'Intents';
import * as IntentsUI from 'IntentsUI';

export interface INUIAddVoiceShortcutViewControllerDelegate<INUIAddVoiceShortcutViewControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didFinishWith
     * @paramLabel error
     */
    addVoiceShortcutViewController<INUIAddVoiceShortcutViewControllerDelegate>(param1: IntentsUI.INUIAddVoiceShortcutViewController, didFinishWith: Intents.INVoiceShortcut, error: Error): void;
    /**
     * @paramLabel _
     */
    addVoiceShortcutViewControllerDidCancel<INUIAddVoiceShortcutViewControllerDelegate>(param1: IntentsUI.INUIAddVoiceShortcutViewController): void;
}