import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIFont{
    export class Width{
        /**
         * @paramLabel _
         */
        constructor(param1: CoreGraphics.CGFloat);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreGraphics.CGFloat);
        rawValue: CoreGraphics.CGFloat
        static condensed: UIKit.UIFont.Width
        static standard: UIKit.UIFont.Width
        static expanded: UIKit.UIFont.Width
        static compressed: UIKit.UIFont.Width
    }
}