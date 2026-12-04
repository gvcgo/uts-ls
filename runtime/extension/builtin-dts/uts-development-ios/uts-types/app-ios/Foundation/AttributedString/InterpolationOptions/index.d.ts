import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    /**
     * Options that affect the behavior of string interpolation on the attributed string.
     */
    export class InterpolationOptions{
        rawValue: Swift.UInt
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        static insertAttributesWithoutMerging: Foundation.AttributedString.InterpolationOptions
    }
}