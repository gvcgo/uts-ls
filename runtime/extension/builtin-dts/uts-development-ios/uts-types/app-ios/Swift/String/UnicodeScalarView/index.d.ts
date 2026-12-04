export * from "./Iterator"

import * as Swift from 'Swift';

export namespace String{
    /**
     * A view of a string’s contents as a collection of Unicode scalar values.
     */
    export class UnicodeScalarView{
        /**
         * The position of the first Unicode scalar value if the string is
 
nonempty.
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
         * Returns the distance between two indices.
         * @paramLabel from
         * @paramLabel to
         */
        distance(from: Swift.String.Index, to: Swift.String.Index): Swift.Int;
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
         * Returns an iterator over the elements of the collection.
         */
        makeIterator(): Swift.String.UnicodeScalarView.Iterator;
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * Creates a new collection containing the specified number of a single,
 
repeated value.
         */
        constructor();
        /**
         * Prepares the collection to store the specified number of elements, when
 
doing so is appropriate for the underlying type.
         * @paramLabel _
         */
        reserveCapacity(param1: Swift.Int): void;
        /**
         * Appends the given Unicode scalar to the view.
         * @paramLabel _
         */
        append(param1: Swift.Unicode.Scalar): void;
        /**
         * Appends the given Unicode scalar to the view.
         * @paramLabel contentsOf
         */
        append<S>(contentsOf: S): void;
        /**
         * @paramLabel _
         * @paramLabel with
         */
        replaceSubrange<C>(param1: Swift.Range<Swift.String.Index>, _with: C): void;
        /**
         * Returns a mirror that reflects the Unicode scalars view of a string.
         */
        customMirror: Swift.Mirror
        /**
         * A custom playground Quick Look for this instance.
         */
        customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    }
}