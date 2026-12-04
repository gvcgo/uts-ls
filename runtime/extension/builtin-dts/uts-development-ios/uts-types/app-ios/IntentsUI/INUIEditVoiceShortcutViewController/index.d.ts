import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';
import * as IntentsUI from 'IntentsUI';

export class INUIEditVoiceShortcutViewController extends UIKit.UIViewController{
    delegate: IntentsUI.INUIEditVoiceShortcutViewControllerDelegate
    /**
     * @paramLabel voiceShortcut
     */
    constructor(voiceShortcut: Intents.INVoiceShortcut);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}