import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace IndexSet{
    /**
     * A view of the contents of an IndexSet, organized by range.
     */
    export class RangeView{
        /**
         * The beginning index in the range.
         */
        startIndex: Swift.Int
        /**
         * The ending index in the range.
         */
        endIndex: Swift.Int
        /**
         * Returns an iterator over the indexes of this range view.
         */
        makeIterator(): Swift.IndexingIterator<Foundation.IndexSet.RangeView>;
        /**
         * Returns the first index where the specified value appears in the collection.
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        /**
         * Returns the first index where the specified value appears in the collection.
         * @paramLabel before
         */
        index(before: Swift.Int): Swift.Int;
    }
}