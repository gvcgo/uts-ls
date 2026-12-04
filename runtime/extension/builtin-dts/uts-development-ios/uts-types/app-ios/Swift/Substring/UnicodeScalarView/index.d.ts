import * as Swift from 'Swift';

export namespace Substring{
    export class UnicodeScalarView{
        /**
         * The position of the first element in a nonempty collection.
         */
        startIndex: Swift.String.Index
        /**
         * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
         */
        endIndex: Swift.String.Index
        /**
         * The indices that are valid for subscripting the collection, in ascending
 
order.
         */
        indices: Swift.DefaultIndices<Swift.String.UnicodeScalarView>
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel after
         */
        index(after: Swift.String.Index): Swift.String.Index;
        /**
         * Offsets the given index by the specified distance, or so that it equals
 
the given limiting index.
         * @paramLabel after
         */
        formIndex(after: Swift.String.Index): void;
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
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel before
         */
        index(before: Swift.String.Index): Swift.String.Index;
        /**
         * Offsets the given index by the specified distance, or so that it equals
 
the given limiting index.
         * @paramLabel before
         */
        formIndex(before: Swift.String.Index): void;
        /**
         * Creates a new collection containing the specified number of a single,
 
repeated value.
         */
        constructor();
        /**
         * @paramLabel _
         * @paramLabel with
         */
        replaceSubrange<C>(param1: Swift.Range<Swift.String.Index>, _with: C): void;
    }
}