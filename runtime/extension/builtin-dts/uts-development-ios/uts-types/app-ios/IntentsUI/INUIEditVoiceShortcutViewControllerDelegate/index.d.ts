import * as Foundation from 'Foundation';
import * as Intents from 'Intents';
import * as IntentsUI from 'IntentsUI';

export interface INUIEditVoiceShortcutViewControllerDelegate<INUIEditVoiceShortcutViewControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel error
     */
    editVoiceShortcutViewController<INUIEditVoiceShortcutViewControllerDelegate>(param1: IntentsUI.INUIEditVoiceShortcutViewController, didUpdate: Intents.INVoiceShortcut, error: Error): void;
    /**
     * @paramLabel _
     * @paramLabel didDeleteVoiceShortcutWithIdentifier
     */
    editVoiceShortcutViewController<INUIEditVoiceShortcutViewControllerDelegate>(param1: IntentsUI.INUIEditVoiceShortcutViewController, didDeleteVoiceShortcutWithIdentifier: Foundation.UUID): void;
    /**
     * @paramLabel _
     */
    editVoiceShortcutViewControllerDidCancel<INUIEditVoiceShortcutViewControllerDelegate>(param1: IntentsUI.INUIEditVoiceShortcutViewController): void;
}