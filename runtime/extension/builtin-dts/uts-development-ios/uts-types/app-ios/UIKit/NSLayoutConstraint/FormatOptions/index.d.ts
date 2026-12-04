import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSLayoutConstraint{
    /**
     * A bit mask that specifies both a part of an interface element to align and a direction for the alignment between two interface elements.
     */
    export class FormatOptions{
        /**
         * Creates a formatting-options structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllLeft: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllRight: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllTop: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllBottom: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllLeading: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllTrailing: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllCenterX: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using 
 on each.
         */
        static alignAllCenterY: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using the last baseline of each one.
         */
        static alignAllLastBaseline: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align all specified interface elements using the first baseline of each one.
         */
        static alignAllFirstBaseline: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Bit mask that can be combined with a 
 variable to yield only the alignment portion of the format options.
         */
        static alignmentMask: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Arrange objects in order based on the normal text flow for the current user interface language. In left-to-right languages (like English), this arrangement results in the first object being placed farthest to the left, the next one to its right, and so on. In right-to-left languages (like Arabic or Hebrew), the ordering is reversed.
         */
        static directionLeadingToTrailing: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Arrange objects in order from left to right.
         */
        static directionLeftToRight: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Arrange objects in order from right to left.
         */
        static directionRightToLeft: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * A bit mask that can be combined with an 
 variable to yield only the direction portion of the format options.
         */
        static directionMask: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * Align elements vertically according to their baseline positions.
         */
        static spacingBaselineToBaseline: UIKit.NSLayoutConstraint.FormatOptions
        /**
         * A bit mask that can be combined with an 
 variable to yield only the spacing baseline spacing portion of the format options.
         */
        static spacingMask: UIKit.NSLayoutConstraint.FormatOptions
    }
}