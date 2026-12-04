import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A class that represents a contiguous range between two locations inside document contents.
 */
export class NSTextRange extends ObjectiveC.NSObject{
    /**
     * Creates a new text range with the starting and ending locations you specify.
     * @paramLabel location
     * @paramLabel end
     */
    constructor(location: UIKit.NSTextLocation, end: UIKit.NSTextLocation);
    /**
     * Creates a new text range with the starting and ending locations you specify.
     * @paramLabel location
     */
    constructor(location: UIKit.NSTextLocation);
    /**
     * Returns whether the text range is empty.
     */
    isEmpty: Swift.Bool
    /**
     * Returns the starting location of the text range.
     */
    location: UIKit.NSTextLocation
    /**
     * Returns the ending location of the text range.
     */
    endLocation: UIKit.NSTextLocation
    /**
     * Compares two text ranges.
     * @paramLabel to
     */
    isEqual(to: UIKit.NSTextRange): Swift.Bool;
    /**
     * Determines if the text range you specify is in the current text range.
     * @paramLabel _
     */
    contains(param1: UIKit.NSTextLocation): Swift.Bool;
    /**
     * Determines if the text range you specify is in the current text range.
     * @paramLabel _
     */
    contains(param1: UIKit.NSTextRange): Swift.Bool;
    /**
     * Determines if two ranges intersect.
     * @paramLabel _
     */
    intersects(param1: UIKit.NSTextRange): Swift.Bool;
    /**
     * Returns the range, if any, where two text ranges intersect.
     * @paramLabel _
     */
    intersection(param1: UIKit.NSTextRange): NSTextRange;
    /**
     * Returns a new text range by forming the union with the text range you provide.
     * @paramLabel _
     */
    union(param1: UIKit.NSTextRange): NSTextRange;
}