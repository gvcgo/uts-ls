import * as IntentsUI from 'IntentsUI';

export interface INUIAddVoiceShortcutButtonDelegate<INUIAddVoiceShortcutButtonDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel for
     */
    present<INUIAddVoiceShortcutButtonDelegate>(param1: IntentsUI.INUIAddVoiceShortcutViewController, _for: IntentsUI.INUIAddVoiceShortcutButton): void;
    /**
     * @paramLabel _
     * @paramLabel for
     */
    present<INUIAddVoiceShortcutButtonDelegate>(param1: IntentsUI.INUIEditVoiceShortcutViewController, _for: IntentsUI.INUIAddVoiceShortcutButton): void;
}