import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIView{
    /**
     * Options for automatic view resizing.
     */
    export class AutoresizingMask{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Resizing performed by expanding or shrinking a view in the direction of the left margin.
         */
        static flexibleLeftMargin: UIKit.UIView.AutoresizingMask
        /**
         * Resizing performed by expanding or shrinking a view’s width.
         */
        static flexibleWidth: UIKit.UIView.AutoresizingMask
        /**
         * Resizing performed by expanding or shrinking a view in the direction of the right margin.
         */
        static flexibleRightMargin: UIKit.UIView.AutoresizingMask
        /**
         * Resizing performed by expanding or shrinking a view in the direction of the top margin.
         */
        static flexibleTopMargin: UIKit.UIView.AutoresizingMask
        /**
         * Resizing performed by expanding or shrinking a view's height.
         */
        static flexibleHeight: UIKit.UIView.AutoresizingMask
        /**
         * Resizing performed by expanding or shrinking a view in the direction of the bottom margin.
         */
        static flexibleBottomMargin: UIKit.UIView.AutoresizingMask
    }
}