import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';
import * as IntentsUI from 'IntentsUI';

export class INUIAddVoiceShortcutViewController extends UIKit.UIViewController{
    delegate: IntentsUI.INUIAddVoiceShortcutViewControllerDelegate
    /**
     * @paramLabel shortcut
     */
    constructor(shortcut: Intents.INShortcut);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}