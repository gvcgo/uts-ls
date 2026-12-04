export * from "./Iterator"

import * as Swift from 'Swift';

export namespace String{
    /**
     * A view of a string’s contents as a collection of UTF-16 code units.
     */
    export class UTF16View{
        /**
         * The position of the first code unit if the 
 is
 
nonempty; identical to 
 otherwise.
         */
        startIndex: Swift.String.Index
        /**
         * The “past the end” position—that is, the position one greater than
 
the last valid subscript argument.
         */
        endIndex: Swift.String.Index
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel after
         */
        index(after: Swift.String.Index): Swift.String.Index;
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel before
         */
        index(before: Swift.String.Index): Swift.String.Index;
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel _
         * @paramLabel offsetBy
         */
        index(param1: Swift.String.Index, offsetBy: Swift.Int): Swift.String.Index;
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel _
         * @paramLabel offsetBy
         * @paramLabel limitedBy
         */
        index(param1: Swift.String.Index, offsetBy: Swift.Int, limitedBy: Swift.String.Index): Swift.String.Index;
        /**
         * Returns the distance between two indices.
         * @paramLabel from
         * @paramLabel to
         */
        distance(from: Swift.String.Index, to: Swift.String.Index): Swift.Int;
        /**
         * The number of elements in the collection.
         */
        count: Swift.Int
        /**
         * Returns an iterator over the elements of the collection.
         */
        makeIterator(): Swift.String.UTF16View.Iterator;
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * Returns a mirror that reflects the UTF-16 view of a string.
         */
        customMirror: Swift.Mirror
        /**
         * A custom playground Quick Look for this instance.
         */
        customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    }
}