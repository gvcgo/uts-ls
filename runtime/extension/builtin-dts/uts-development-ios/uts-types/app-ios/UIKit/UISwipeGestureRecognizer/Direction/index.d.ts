import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UISwipeGestureRecognizer{
    /**
     * The direction of the swipe.
     */
    export class Direction{
        /**
         * Creates a swipe direction structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The touch or touches swipe to the right.
         */
        static right: UIKit.UISwipeGestureRecognizer.Direction
        /**
         * The touch or touches swipe to the left.
         */
        static left: UIKit.UISwipeGestureRecognizer.Direction
        /**
         * The touch or touches swipe upward.
         */
        static up: UIKit.UISwipeGestureRecognizer.Direction
        /**
         * The touch or touches swipe downward.
         */
        static down: UIKit.UISwipeGestureRecognizer.Direction
    }
}