import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Intents from 'Intents';
import * as IntentsUI from 'IntentsUI';

export class INUIAddVoiceShortcutButton extends UIKit.UIButton{
    /**
     * @paramLabel style
     */
    constructor(style: IntentsUI.INUIAddVoiceShortcutButtonStyle);
    style: IntentsUI.INUIAddVoiceShortcutButtonStyle
    /**
     * @paramLabel _
     */
    setStyle(param1: IntentsUI.INUIAddVoiceShortcutButtonStyle): void;
    delegate: IntentsUI.INUIAddVoiceShortcutButtonDelegate
    shortcut: Intents.INShortcut
    cornerRadius: CoreGraphics.CGFloat
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * @paramLabel type
     */
    constructor(type: UIKit.UIButton.ButtonType);
}