import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIPasteControl{
    /**
     * An object that determines a paste button’s color, corner style, icon, and text.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * An option that determines whether the paste button composes an icon, textual label, or both.
         */
        displayMode: UIKit.UIPasteControl.DisplayMode
        /**
         * A value that rounds the edges of a paste button.
         */
        cornerRadius: CoreGraphics.CGFloat
        /**
         * A color for the paste button’s icon and text.
         */
        baseForegroundColor: UIKit.UIColor
        /**
         * A color for the paste button’s background.
         */
        baseBackgroundColor: UIKit.UIColor
        constructor();
        /**
         * A shape for the button among a predetermined set of templates.
         */
        cornerStyle: UIKit.UIButton.Configuration.CornerStyle
    }
}