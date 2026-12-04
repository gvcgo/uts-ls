import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIScrollView{
    /**
     * Deceleration rates for the scroll view.
     */
    export class DecelerationRate{
        /**
         * Creates a deceleration rate with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreGraphics.CGFloat);
        rawValue: CoreGraphics.CGFloat
        /**
         * The default deceleration rate for a scroll view.
         */
        static normal: UIKit.UIScrollView.DecelerationRate
        /**
         * A fast deceleration rate for a scroll view.
         */
        static fast: UIKit.UIScrollView.DecelerationRate
    }
}