import * as Swift from 'Swift';

export namespace String{
    /**
     * A view of a string’s contents as a collection of UTF-8 code units.
     */
    export class UTF8View{
        /**
         * The position of the first code unit if the UTF-8 view is
 
nonempty.
         */
        startIndex: Swift.String.Index
        /**
         * The “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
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
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * The number of elements in the collection.
         */
        count: Swift.Int
        /**
         * Returns a mirror that reflects the UTF-8 view of a string.
         */
        customMirror: Swift.Mirror
        /**
         * @paramLabel _
         */
        withContiguousStorageIfAvailable<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
        /**
         * A custom playground Quick Look for this instance.
         */
        customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    }
}