import * as Swift from 'Swift';

export namespace Substring{
    export class UTF8View{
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
        indices: Swift.DefaultIndices<Swift.String.UTF8View>
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel after
         */
        index(after: Swift.String.Index): Swift.String.Index;
        /**
         * Replaces the given index with its successor.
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
         * @paramLabel _
         */
        withContiguousStorageIfAvailable<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
        /**
         * Returns the first index where the specified value appears in the
 
collection.
         * @paramLabel before
         */
        index(before: Swift.String.Index): Swift.String.Index;
        /**
         * Replaces the given index with its successor.
         * @paramLabel before
         */
        formIndex(before: Swift.String.Index): void;
    }
}