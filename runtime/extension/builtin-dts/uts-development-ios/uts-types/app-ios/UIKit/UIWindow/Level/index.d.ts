import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIWindow{
    /**
     * The positioning of windows relative to each other.
     */
    export class Level{
        /**
         * Creates a window level structure with the specified raw value.
         * @paramLabel _
         */
        constructor(param1: CoreGraphics.CGFloat);
        /**
         * Creates a window level structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreGraphics.CGFloat);
        rawValue: CoreGraphics.CGFloat
        /**
         * The default level.  
         */
        static normal: UIKit.UIWindow.Level
        /**
         * The level for an alert view.  
         */
        static alert: UIKit.UIWindow.Level
        /**
         * The level for a status window. 
         */
        static statusBar: UIKit.UIWindow.Level
    }
}