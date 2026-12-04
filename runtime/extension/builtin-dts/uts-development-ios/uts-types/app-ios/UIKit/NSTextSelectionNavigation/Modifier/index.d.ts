import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextSelectionNavigation{
    /**
     * Values that describe how the framework handles different kinds of selection modifiers.
     */
    export class Modifier{
        /**
         * Creates a new navigation modifier using a raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The value that indicates the framework extends the selection by not moving the initial location while in a drag selection.
         */
        static extend: UIKit.NSTextSelectionNavigation.Modifier
        /**
         * The value that indicates the framework extends the selection visually inside the rectangular area defined by the anchor and drag positions.
         */
        static visual: UIKit.NSTextSelectionNavigation.Modifier
        /**
         * The value that indicates the framework extends the selection visually inside the rectangular area defined by the anchor and dragged positions.
         */
        static multiple: UIKit.NSTextSelectionNavigation.Modifier
    }
}